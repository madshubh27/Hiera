function buildFinalReport({ interview, state, evaluations, readiness }) {
  const averageScore = readiness?.averageScore ?? (evaluations.length
    ? evaluations.reduce((sum, evaluation) => sum + evaluation.weightedScore, 0) / evaluations.length
    : 0);

  const skillScores = state.skillScores && typeof state.skillScores.toJSON === 'function'
    ? state.skillScores.toJSON()
    : Object.fromEntries(state.skillScores || []);

  return {
    interviewId: interview._id,
    candidateId: interview.candidateId,
    status: interview.status,
    finalScore: Number((readiness?.readinessScore ?? (averageScore * 10)).toFixed(2)),
    readinessCategory: readiness?.category || 'Needs Improvement',
    readinessExplanation: readiness?.explanation || '',
    skillBreakdown: skillScores,
    strengths: state.strengths || [],
    weaknesses: state.weaknesses || [],
    difficultyHistory: state.difficultyHistory || [],
    timeline: state.interviewTimeline || [],
    failureCount: state.consecutiveFailures,
    timeoutWarnings: state.timeoutWarnings,
    timeoutViolations: state.context?.timeoutViolations || 0,
    questionCount: evaluations.length,
    averageScore: Number(averageScore.toFixed ? averageScore.toFixed(2) : averageScore),
    generatedAt: new Date().toISOString(),
    recommendations: evaluations.map((evaluation) => evaluation.feedback),
    explanation: {
      difficultyChanges: (state.interviewTimeline || []).map((item) => item.summary),
      terminationReason: state.terminationReason || interview.terminationReason || '',
      scoreCalculation: 'Readiness score is derived from the average weighted question score, scaled to 100, minus penalties for timeouts and irrelevant responses.'
    }
  };
}

module.exports = { buildFinalReport };
