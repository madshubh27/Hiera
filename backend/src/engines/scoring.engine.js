const { clamp, normalizeScoreToPercent } = require('../utils/scoreCalculator');

const QUESTION_WEIGHTS = {
  accuracy: 0.35,
  clarity: 0.2,
  depth: 0.2,
  relevance: 0.15,
  timeEfficiency: 0.1
};

function calculateQuestionScore(scores = {}) {
  const normalized = {
    accuracy: clamp(scores.accuracy),
    clarity: clamp(scores.clarity),
    depth: clamp(scores.depth),
    relevance: clamp(scores.relevance),
    timeEfficiency: clamp(scores.timeEfficiency)
  };

  const weightedScore = Number((
    normalized.accuracy * QUESTION_WEIGHTS.accuracy +
    normalized.clarity * QUESTION_WEIGHTS.clarity +
    normalized.depth * QUESTION_WEIGHTS.depth +
    normalized.relevance * QUESTION_WEIGHTS.relevance +
    normalized.timeEfficiency * QUESTION_WEIGHTS.timeEfficiency
  ).toFixed(2));

  return {
    ...normalized,
    weightedScore,
    normalizedPercent: normalizeScoreToPercent(weightedScore),
    explanation: 'Weighted scoring uses Accuracy 35%, Clarity 20%, Depth 20%, Relevance 15%, and Time Efficiency 10%.'
  };
}

function aggregateSkillScores(existingSkillScores = {}, skillSignals = [], score = 0) {
  const nextSkillScores = { ...existingSkillScores };
  const uniqueSignals = Array.from(new Set((skillSignals || []).filter(Boolean)));

  uniqueSignals.forEach((signal) => {
    const currentScore = Number(nextSkillScores[signal] || 0);
    nextSkillScores[signal] = Number((((currentScore * 0.7) + (score * 0.3))).toFixed(2));
  });

  return nextSkillScores;
}

function calculateAverageScore(questionScores = []) {
  if (!questionScores.length) {
    return 0;
  }

  return Number((questionScores.reduce((sum, value) => sum + value, 0) / questionScores.length).toFixed(2));
}

function calculateFinalReadinessScore({
  questionScores = [],
  timeoutWarnings = 0,
  timeoutViolations = 0,
  repeatedIrrelevantResponses = 0
} = {}) {
  const averageScore = calculateAverageScore(questionScores);
  const penalties = (timeoutWarnings * 2) + (timeoutViolations * 5) + (repeatedIrrelevantResponses * 4);
  const readinessScore = Math.max(0, Math.min(100, Number((averageScore * 10 - penalties).toFixed(2))));

  const category = readinessScore >= 80 ? 'Strong' : readinessScore >= 60 ? 'Average' : 'Needs Improvement';

  return {
    readinessScore,
    category,
    averageScore,
    penalties,
    explanation: 'Final readiness score is derived from the average weighted question score, scaled to 100, and reduced by timeout and relevance penalties.'
  };
}

module.exports = {
  QUESTION_WEIGHTS,
  calculateQuestionScore,
  aggregateSkillScores,
  calculateAverageScore,
  calculateFinalReadinessScore
};