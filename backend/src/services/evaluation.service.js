const Evaluation = require('../models/Evaluation');
const { calculateQuestionScore } = require('../engines/scoring.engine');
const { evaluateAnswerSemantics, generateFeedback } = require('../ai/gemini.service');
const { calculateTimePenalty } = require('../engines/timeManagement.engine');

async function evaluateAnswer({ interviewId, questionId, questionText, answerText, timeTakenMs, expectedSignals, difficulty }) {
  const semanticResult = await evaluateAnswerSemantics({ questionText, answerText, expectedSignals });
  const timerResult = calculateTimePenalty({
    timeTakenMs,
    budgetMs: difficulty === 'Hard' ? 75000 : difficulty === 'Medium' ? 60000 : 45000
  });

  const scoreBundle = calculateQuestionScore({
    accuracy: semanticResult.accuracy ?? 5,
    clarity: semanticResult.clarity ?? 5,
    depth: semanticResult.depth ?? 5,
    relevance: semanticResult.relevance ?? 5,
    timeEfficiency: timerResult.timeEfficiency
  });

  const feedbackPayload = await generateFeedback({
    questionText,
    answerText,
    semanticScores: semanticResult,
    weightedScore: scoreBundle.weightedScore
  });

  return Evaluation.create({
    interviewId,
    questionId,
    accuracy: scoreBundle.metricScores.accuracy,
    relevance: scoreBundle.metricScores.relevance,
    communication: scoreBundle.metricScores.clarity,
    confidence: Math.max(0, Math.min(10, Math.round((scoreBundle.metricScores.accuracy + scoreBundle.metricScores.clarity) / 2))),
    timeEfficiency: scoreBundle.metricScores.timeEfficiency,
    weightedScore: scoreBundle.weightedScore,
    explanation: feedbackPayload.explanation || semanticResult.explanation || '',
    feedback: feedbackPayload.feedback || semanticResult.feedback || 'Good answer. Improve depth and concrete examples.',
    rubric: { timerResult, semanticResult, scoreBundle }
  });
}

module.exports = { evaluateAnswer };
