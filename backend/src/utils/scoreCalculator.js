function clamp(value, min = 0, max = 10) {
  return Math.max(min, Math.min(max, value));
}

function calculateWeightedScore(scores) {
  const weights = {
    accuracy: 0.3,
    relevance: 0.2,
    communication: 0.15,
    confidence: 0.15,
    timeEfficiency: 0.2
  };

  const weighted =
    clamp(scores.accuracy) * weights.accuracy +
    clamp(scores.relevance) * weights.relevance +
    clamp(scores.communication) * weights.communication +
    clamp(scores.confidence) * weights.confidence +
    clamp(scores.timeEfficiency) * weights.timeEfficiency;

  return Number(weighted.toFixed(2));
}

function normalizeScoreToPercent(weightedScore, maxScore = 10) {
  return Number(((clamp(weightedScore, 0, maxScore) / maxScore) * 100).toFixed(2));
}

function calculateReadinessScore({ scores, timeoutWarnings = 0, timeoutViolations = 0 }) {
  const averageScore = scores.length
    ? scores.reduce((sum, score) => sum + score, 0) / scores.length
    : 0;

  const penalty = timeoutWarnings * 2 + timeoutViolations * 5;
  return Number(Math.max(0, Math.min(100, averageScore * 10 - penalty)).toFixed(2));
}

module.exports = { clamp, calculateWeightedScore, normalizeScoreToPercent, calculateReadinessScore };
