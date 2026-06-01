const { buildFinalReport } = require('../utils/reportGenerator');

function generateFinalReport(interview, state, evaluations, readiness) {
  return buildFinalReport({ interview, state, evaluations, readiness });
}

module.exports = { generateFinalReport };
