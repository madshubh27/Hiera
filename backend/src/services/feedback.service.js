function buildFeedbackSummary(evaluations) {
  return evaluations.map((evaluation) => evaluation.feedback);
}

module.exports = { buildFeedbackSummary };
