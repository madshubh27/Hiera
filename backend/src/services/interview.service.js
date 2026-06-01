const Interview = require('../models/Interview');
const InterviewState = require('../models/InterviewState');
const Question = require('../models/Question');
const Evaluation = require('../models/Evaluation');
const { generateQuestion } = require('./question.service');
const { evaluateAnswer } = require('./evaluation.service');
const { transitionDifficulty } = require('../engines/adaptiveDifficulty.engine');
const { createInterviewState, updateInterviewState, snapshotInterviewState } = require('../engines/interviewStateManager');
const { generateFinalReport } = require('../engines/report.engine');
const { calculateFinalReadinessScore, calculateAverageScore } = require('../engines/scoring.engine');
const { getTimerBudgetMs, calculateTimePenalty } = require('../engines/timeManagement.engine');
const { checkTermination } = require('../engines/termination.engine');
const { buildTimelineEntry } = require('../engines/timeline.engine');

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

async function startInterview({ candidateId, roleTitle, jdAnalysis, resumeAnalysis }) {
  const interview = await Interview.create({
    candidateId,
    roleTitle,
    jdAnalysis,
    resumeAnalysis,
    status: 'active',
    currentDifficulty: 'Easy',
    interviewStatus: 'active',
    startedAt: new Date()
  });

  const initialState = createInterviewState({
    interviewId: interview._id,
    candidateId,
    difficulty: 'Easy'
  });

  await InterviewState.create({
    ...initialState,
    interviewId: interview._id,
    phase: 'in_progress',
    interviewStatus: 'active',
    difficultyHistory: ['Easy'],
    context: {
      roleTitle,
      resumeAnalysis,
      jdAnalysis,
      timeoutViolations: 0
    }
  });

  return {
    interview,
    state: snapshotInterviewState(initialState)
  };
}

async function generateNextQuestion({ interviewId, skillFocus = 'general' }) {
  const interview = await Interview.findById(interviewId);
  const state = await InterviewState.findOne({ interviewId });
  const sequenceNumber = await Question.countDocuments({ interviewId }) + 1;

  const question = await generateQuestion({
    interviewId,
    roleTitle: interview.roleTitle,
    jdAnalysis: interview.jdAnalysis,
    resumeAnalysis: interview.resumeAnalysis,
    difficulty: interview.currentDifficulty,
    skillFocus,
    sequenceNumber
  });

  state.currentQuestionId = question._id;
  state.currentQuestionIndex = interview.currentQuestionIndex;
  state.askedQuestionIds = [...safeArray(state.askedQuestionIds), question._id];
  state.phase = 'waiting_answer';
  state.interviewStatus = 'active';

  await state.save();

  return {
    question,
    timerBudgetMs: getTimerBudgetMs(interview.currentDifficulty),
    voicePrompt: question.voiceScript || question.questionText
  };
}

async function submitAndEvaluateAnswer({ interviewId, questionId, answerText, timeTakenMs = 0, transcript = '', speechMeta = {} }) {
  const question = await Question.findById(questionId);
  const interview = await Interview.findById(interviewId);
  const state = await InterviewState.findOne({ interviewId });

  if (!question || !interview || !state) {
    throw new Error('Interview session not found or question is invalid.');
  }

  const normalizedAnswer = String(answerText || '').trim();
  const timerOutcome = calculateTimePenalty({
    timeTakenMs,
    budgetMs: getTimerBudgetMs(interview.currentDifficulty)
  });

  const emptyAnswer = normalizedAnswer.length === 0;
  const extremelyLongResponse = normalizedAnswer.length > 12000;
  const cleanedAnswer = extremelyLongResponse ? normalizedAnswer.slice(0, 12000) : normalizedAnswer;

  const evaluation = emptyAnswer
    ? {
        accuracy: 0,
        relevance: 0,
        communication: 0,
        confidence: 0,
        timeEfficiency: timerOutcome.timeEfficiency,
        weightedScore: 0,
        feedback: 'No answer was detected. Please respond verbally to continue.',
        explanation: 'Empty answers receive the minimum score and trigger failure tracking.',
        rubric: { timerOutcome, emptyAnswer: true, speechMeta, transcript }
      }
    : await evaluateAnswer({
        interviewId,
        questionId,
        questionText: question.questionText,
        answerText: cleanedAnswer,
        timeTakenMs,
        expectedSignals: question.expectedSignals,
        difficulty: interview.currentDifficulty
      });

  const recentScores = [...safeArray(state.questionHistory).slice(-1).map((item) => item.evaluation.weightedScore), evaluation.weightedScore];
  const difficultyState = transitionDifficulty({ currentDifficulty: interview.currentDifficulty }, evaluation.weightedScore, recentScores);
  const questionTimeline = buildTimelineEntry({
    questionIndex: interview.currentQuestionIndex + 1,
    questionText: question.questionText,
    difficulty: interview.currentDifficulty,
    answerText: cleanedAnswer,
    evaluation,
    timing: timerOutcome,
    stateChanges: {
      difficultyChanged: difficultyState.difficultyChanged,
      difficultyDirection: difficultyState.difficultyExplanation,
      timeoutWarning: timerOutcome.timeoutWarning,
      timeoutViolation: timerOutcome.timeoutViolation,
      emptyAnswer,
      extremelyLongResponse
    }
  });

  const updatedState = updateInterviewState(state.toObject(), {
    question,
    answerText: cleanedAnswer,
    evaluation,
    timing: timerOutcome,
    difficultyState,
    questionSkillTags: safeArray(question.expectedSignals)
  });

  const readiness = calculateFinalReadinessScore({
    questionScores: [...safeArray(state.questionHistory).map((item) => item.evaluation.weightedScore), evaluation.weightedScore],
    timeoutWarnings: updatedState.state.timeoutWarnings,
    timeoutViolations: updatedState.state.context.timeoutViolations || 0,
    repeatedIrrelevantResponses: updatedState.state.repeatedIrrelevantResponses
  });

  interview.totalScore = Number((interview.totalScore + evaluation.weightedScore).toFixed(2));
  interview.currentQuestionIndex += 1;
  interview.currentDifficulty = difficultyState.currentDifficulty;
  interview.timeoutWarnings += timerOutcome.timeoutWarning ? 1 : 0;
  interview.readinessScore = readiness.readinessScore;
  interview.strengths = updatedState.state.strengths;
  interview.weaknesses = updatedState.state.weaknesses;
  interview.conversationHistory = [...safeArray(interview.conversationHistory), {
    questionId,
    questionText: question.questionText,
    answerText: cleanedAnswer,
    transcript,
    speechMeta,
    timing: timerOutcome,
    evaluation,
    stateChanges: {
      before: state.currentDifficulty,
      after: difficultyState.currentDifficulty,
      explanation: difficultyState.difficultyExplanation
    }
  }];
  interview.interviewStatus = updatedState.state.interviewStatus;

  if (updatedState.termination.shouldTerminate) {
    interview.status = 'terminated';
    interview.endedAt = new Date();
    interview.terminationReason = updatedState.termination.reason;
    interview.finalReport = {
      reason: updatedState.termination.reason,
      explanation: updatedState.termination.explanation,
      readiness
    };
  }

  Object.assign(state, updatedState.state);
  state.context = {
    ...(state.context || {}),
    lastTimingOutcome: timerOutcome,
    lastDifficultyExplanation: difficultyState.difficultyExplanation,
    lastReadinessScore: readiness.readinessScore,
    lastTimelineSummary: questionTimeline.summary
  };
  state.interviewTimeline = [...safeArray(state.interviewTimeline), questionTimeline];
  state.scores = {
    ...state.scores,
    accuracy: evaluation.accuracy,
    clarity: evaluation.communication,
    depth: evaluation.rubric?.semanticResult?.depth ?? evaluation.communication,
    relevance: evaluation.relevance,
    timeEfficiency: evaluation.timeEfficiency,
    total: Number((safeArray(state.questionHistory).reduce((sum, item) => sum + item.evaluation.weightedScore, 0) + evaluation.weightedScore).toFixed(2)),
    average: calculateAverageScore([...safeArray(state.questionHistory).map((item) => item.evaluation.weightedScore), evaluation.weightedScore])
  };
  state.difficulty = interview.currentDifficulty;
  state.readinessScore = readiness.readinessScore;
  state.phase = updatedState.state.phase;
  state.interviewStatus = updatedState.state.interviewStatus;

  await Promise.all([interview.save(), state.save()]);
  return {
    evaluation,
    timerOutcome,
    difficultyChange: difficultyState.difficultyExplanation,
    readinessScore: interview.readinessScore,
    interviewStatus: state.interviewStatus,
    timelineEntry: questionTimeline,
    stateSnapshot: snapshotInterviewState(state.toObject())
  };
}

async function evaluateOnlyAnswer({ interviewId, questionId, answerText, timeTakenMs }) {
  const question = await Question.findById(questionId);

  return evaluateAnswer({
    interviewId,
    questionId,
    questionText: question.questionText,
    answerText,
    timeTakenMs,
    expectedSignals: question.expectedSignals
  });
}

async function endInterview({ interviewId, reason = 'manual_end' }) {
  const interview = await Interview.findById(interviewId);
  const state = await InterviewState.findOne({ interviewId });

  interview.status = 'completed';
  interview.interviewStatus = 'completed';
  interview.endedAt = new Date();
  state.phase = 'completed';
  state.terminationReason = reason;
  state.interviewStatus = 'completed';

  await Promise.all([interview.save(), state.save()]);
  return interview;
}

async function generateReport({ interviewId }) {
  const interview = await Interview.findById(interviewId);
  const state = await InterviewState.findOne({ interviewId });
  const evaluations = await Evaluation.find({ interviewId });

  const readiness = calculateFinalReadinessScore({
    questionScores: evaluations.map((item) => item.weightedScore),
    timeoutWarnings: state.timeoutWarnings,
    timeoutViolations: state.context?.timeoutViolations || 0,
    repeatedIrrelevantResponses: state.repeatedIrrelevantResponses
  });

  return generateFinalReport(interview, state, evaluations, readiness);
}

module.exports = {
  startInterview,
  generateNextQuestion,
  submitAndEvaluateAnswer,
  evaluateOnlyAnswer,
  endInterview,
  generateReport
};
