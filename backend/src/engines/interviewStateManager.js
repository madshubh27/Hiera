const { aggregateSkillScores, calculateAverageScore, calculateFinalReadinessScore } = require('./scoring.engine');
const { calculateNextDifficulty } = require('./adaptiveDifficulty.engine');
const { buildTimelineEntry, appendTimeline } = require('./timeline.engine');
const { checkTermination, cleanupStateForTermination } = require('./termination.engine');
const { normalizeAnswerText } = require('../utils/normalizeText');

function toSafeArray(value) {
  return Array.isArray(value) ? value : [];
}

function toSafeNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function buildInitialScores() {
  return {
    accuracy: 0,
    clarity: 0,
    depth: 0,
    relevance: 0,
    timeEfficiency: 0,
    total: 0,
    average: 0
  };
}

class InterviewStateManager {
  static createInitialState({ interviewId, candidateId, difficulty = 'Easy' }) {
    return {
      interviewId,
      candidateId,
      currentQuestionIndex: 0,
      currentDifficulty: difficulty,
      interviewStatus: 'active',
      scores: buildInitialScores(),
      skillScores: {},
      consecutiveFailures: 0,
      timeoutWarnings: 0,
      completedQuestions: [],
      strengths: [],
      weaknesses: [],
      readinessScore: 0,
      interviewTimeline: [],
      repeatedAnswers: 0,
      repeatedIrrelevantResponses: 0,
      averageResponseSpeedMs: 0,
      questionHistory: [],
      currentQuestionId: null,
      context: {
        timeoutViolations: 0
      }
    };
  }

  static calculateDifficultyTransition({ currentDifficulty = 'Easy', score = 0, recentScores = [] }) {
    const normalizedScore = toSafeNumber(score, 0);
    const transition = calculateNextDifficulty({
      currentDifficulty,
      currentScore: normalizedScore,
      recentScores: toSafeArray(recentScores)
    });

    return {
      currentDifficulty: transition.nextDifficulty,
      difficultyChanged: transition.changed,
      difficultyExplanation: transition.explanation,
      difficultyDirection: transition.changed
        ? (normalizedScore >= 8 ? 'increased' : 'decreased')
        : 'maintained'
    };
  }

  static calculateTimelineSummary({ questionIndex, difficulty, weightedScore, difficultyChanged, timeoutWarning, timeoutViolation }) {
    let summary = `Q${questionIndex} -> ${difficulty} -> Score ${weightedScore}`;

    if (difficultyChanged) {
      summary += weightedScore >= 8 ? ' -> Difficulty Increased' : ' -> Difficulty Reduced';
    }

    if (timeoutWarning) {
      summary += ' -> Timeout Warning';
    }

    if (timeoutViolation) {
      summary += ' -> Timeout Violation';
    }

    return summary;
  }

  static calculateAverageResponseSpeed(previousAverageMs, nextResponseMs, responseCount) {
    if (responseCount <= 1) {
      return toSafeNumber(nextResponseMs, 0);
    }

    return Math.round(((toSafeNumber(previousAverageMs, 0) * (responseCount - 1)) + toSafeNumber(nextResponseMs, 0)) / responseCount);
  }

  static deriveStrengthsAndWeaknesses(state, evaluation) {
    const strengths = new Set(toSafeArray(state.strengths));
    const weaknesses = new Set(toSafeArray(state.weaknesses));

    if (evaluation.accuracy >= 7) strengths.add('Strong conceptual accuracy');
    if (evaluation.clarity >= 7) strengths.add('Clear communication');
    if (evaluation.depth >= 7) strengths.add('Good answer depth');
    if (evaluation.relevance >= 7) strengths.add('Relevant response selection');
    if (evaluation.timeEfficiency >= 7) strengths.add('Good time management');

    if (evaluation.accuracy <= 4) weaknesses.add('Needs stronger correctness');
    if (evaluation.clarity <= 4) weaknesses.add('Needs clearer explanation');
    if (evaluation.depth <= 4) weaknesses.add('Needs more depth');
    if (evaluation.relevance <= 4) weaknesses.add('Needs better relevance');
    if (evaluation.timeEfficiency <= 4) weaknesses.add('Needs better pacing');

    return {
      strengths: Array.from(strengths),
      weaknesses: Array.from(weaknesses)
    };
  }

  static calculateStateSnapshot(state) {
    return {
      candidateId: state.candidateId,
      currentQuestionIndex: state.currentQuestionIndex,
      currentDifficulty: state.currentDifficulty,
      interviewStatus: state.interviewStatus,
      scores: state.scores,
      skillScores: state.skillScores,
      consecutiveFailures: state.consecutiveFailures,
      timeoutWarnings: state.timeoutWarnings,
      completedQuestions: state.completedQuestions,
      strengths: state.strengths,
      weaknesses: state.weaknesses,
      readinessScore: state.readinessScore,
      interviewTimeline: state.interviewTimeline
    };
  }

  static applyAnswer(state, {
    question,
    answerText,
    evaluation,
    timing,
    difficultyState,
    skillTags = []
  }) {
    const normalizedAnswer = normalizeAnswerText(answerText);
    const previousAnswer = state.questionHistory.length
      ? normalizeAnswerText(state.questionHistory[state.questionHistory.length - 1].answerText)
      : '';

    const repeatedAnswer = Boolean(normalizedAnswer && normalizedAnswer === previousAnswer);
    const irrelevantResponse = toSafeNumber(evaluation.relevance, 0) <= 3;
    const failedAnswer = toSafeNumber(evaluation.weightedScore, 0) < 4;
    const nextConsecutiveFailures = failedAnswer ? state.consecutiveFailures + 1 : 0;
    const nextTimeoutWarnings = state.timeoutWarnings + (timing.timeoutWarning ? 1 : 0);
    const nextTimeoutViolations = toSafeNumber(state.context?.timeoutViolations, 0) + (timing.timeoutViolation ? 1 : 0);
    const nextRepeatedIrrelevantResponses = state.repeatedIrrelevantResponses + (irrelevantResponse ? 1 : 0);
    const nextRepeatedAnswers = state.repeatedAnswers + (repeatedAnswer ? 1 : 0);

    const updatedScores = {
      accuracy: Number((((toSafeNumber(state.scores.accuracy) * state.currentQuestionIndex) + toSafeNumber(evaluation.accuracy)) / (state.currentQuestionIndex + 1)).toFixed(2)),
      clarity: Number((((toSafeNumber(state.scores.clarity) * state.currentQuestionIndex) + toSafeNumber(evaluation.clarity)) / (state.currentQuestionIndex + 1)).toFixed(2)),
      depth: Number((((toSafeNumber(state.scores.depth) * state.currentQuestionIndex) + toSafeNumber(evaluation.depth)) / (state.currentQuestionIndex + 1)).toFixed(2)),
      relevance: Number((((toSafeNumber(state.scores.relevance) * state.currentQuestionIndex) + toSafeNumber(evaluation.relevance)) / (state.currentQuestionIndex + 1)).toFixed(2)),
      timeEfficiency: Number((((toSafeNumber(state.scores.timeEfficiency) * state.currentQuestionIndex) + toSafeNumber(evaluation.timeEfficiency)) / (state.currentQuestionIndex + 1)).toFixed(2)),
      total: Number((toSafeNumber(state.scores.total) + toSafeNumber(evaluation.weightedScore)).toFixed(2)),
      average: 0
    };

    const previousScores = toSafeArray(state.questionHistory).map((item) => item?.evaluation?.weightedScore).filter((value) => Number.isFinite(Number(value)));
    const questionScores = [...previousScores, toSafeNumber(evaluation.weightedScore)];
    updatedScores.average = calculateAverageScore(questionScores);

    const nextSkillScores = aggregateSkillScores(state.skillScores || {}, skillTags, evaluation.weightedScore);
    const strengthWeakness = InterviewStateManager.deriveStrengthsAndWeaknesses(state, evaluation);

    const termination = checkTermination({
      consecutiveFailures: nextConsecutiveFailures,
      timeoutViolations: nextTimeoutViolations,
      averageScore: updatedScores.average,
      repeatedIrrelevantResponses: nextRepeatedIrrelevantResponses
    });

    const timelineSummary = InterviewStateManager.calculateTimelineSummary({
      questionIndex: state.currentQuestionIndex + 1,
      difficulty: state.currentDifficulty,
      weightedScore: evaluation.weightedScore,
      difficultyChanged: difficultyState.difficultyChanged,
      timeoutWarning: timing.timeoutWarning,
      timeoutViolation: timing.timeoutViolation
    });

    const timelineEntry = buildTimelineEntry({
      questionIndex: state.currentQuestionIndex + 1,
      questionText: question.questionText,
      difficulty: state.currentDifficulty,
      answerText,
      evaluation: { ...evaluation },
      timing,
      stateChanges: {
        difficultyChanged: difficultyState.difficultyChanged,
        difficultyDirection: difficultyState.difficultyDirection,
        terminationReason: termination.reason,
        timeoutWarning: timing.timeoutWarning,
        timeoutViolation: timing.timeoutViolation,
        repeatedAnswer,
        repeatedIrrelevantResponse: irrelevantResponse
      }
    });

    const readiness = calculateFinalReadinessScore({
      questionScores,
      timeoutWarnings: nextTimeoutWarnings,
      timeoutViolations: nextTimeoutViolations,
      repeatedIrrelevantResponses: nextRepeatedIrrelevantResponses
    });

    const nextState = {
      ...state,
      currentQuestionIndex: state.currentQuestionIndex + 1,
      currentQuestionId: question._id,
      currentDifficulty: difficultyState.currentDifficulty,
      interviewStatus: termination.shouldTerminate ? 'terminated' : 'active',
      scores: updatedScores,
      skillScores: nextSkillScores,
      consecutiveFailures: nextConsecutiveFailures,
      timeoutWarnings: nextTimeoutWarnings,
      completedQuestions: [...toSafeArray(state.completedQuestions), question._id],
      strengths: strengthWeakness.strengths,
      weaknesses: strengthWeakness.weaknesses,
      readinessScore: readiness.readinessScore,
      interviewTimeline: appendTimeline(toSafeArray(state.interviewTimeline), timelineEntry),
      questionHistory: [...toSafeArray(state.questionHistory), {
        questionId: question._id,
        questionText: question.questionText,
        answerText,
        evaluation,
        timing,
        difficultyBefore: state.currentDifficulty,
        difficultyAfter: difficultyState.currentDifficulty,
        createdAt: new Date().toISOString(),
        summary: timelineSummary
      }],
      repeatedAnswers: nextRepeatedAnswers,
      repeatedIrrelevantResponses: nextRepeatedIrrelevantResponses,
      averageResponseSpeedMs: InterviewStateManager.calculateAverageResponseSpeed(state.averageResponseSpeedMs, timing.timeTakenMs, state.currentQuestionIndex + 1),
      context: {
        ...(state.context || {}),
        timeoutViolations: nextTimeoutViolations,
        lastDifficultyExplanation: difficultyState.difficultyExplanation,
        lastTerminationExplanation: termination.explanation,
        lastTimingExplanation: timing.explanation
      }
    };

    const cleanedState = termination.shouldTerminate
      ? cleanupStateForTermination(nextState, termination)
      : nextState;

    return {
      state: cleanedState,
      termination,
      timelineEntry,
      repeatedAnswer,
      readiness
    };
  }

  static explainTransition({ previousDifficulty, nextDifficulty, score, lastTwoScores = [] }) {
    if (previousDifficulty === nextDifficulty) {
      return `Difficulty remained ${nextDifficulty} because the score ${score} was within the stable range.`;
    }

    if (nextDifficulty === 'Easy' && previousDifficulty !== 'Easy') {
      return `Difficulty decreased from ${previousDifficulty} to Easy due to weaker performance across the last ${Math.min(2, lastTwoScores.length || 1)} question(s).`;
    }

    if (nextDifficulty === 'Hard') {
      return `Difficulty increased from ${previousDifficulty} to Hard due to strong performance across the last ${Math.min(2, lastTwoScores.length || 1)} question(s).`;
    }

    return `Difficulty changed from ${previousDifficulty} to ${nextDifficulty} based on deterministic scoring rules.`;
  }

  static updateAfterAnswer(state, payload) {
    return InterviewStateManager.applyAnswer(state, payload);
  }
}

function createInitialState(input) {
  return InterviewStateManager.createInitialState(input);
}

function updateInterviewState(state, input) {
  return InterviewStateManager.updateAfterAnswer(state, input);
}

function snapshotInterviewState(state) {
  return InterviewStateManager.calculateStateSnapshot(state);
}

module.exports = {
  InterviewStateManager,
  createInitialState,
  updateInterviewState,
  snapshotInterviewState,
  normalizeAnswerText,
  toSafeArray,
  toSafeNumber
};