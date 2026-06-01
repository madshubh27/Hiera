function checkTermination({ consecutiveFailures = 0, timeoutViolations = 0, averageScore = 0, repeatedIrrelevantResponses = 0 }) {
  if (consecutiveFailures >= 3) {
    return {
      shouldTerminate: true,
      reason: 'consecutive_failures',
      explanation: 'Interview ended early due to 3 consecutive poor answers.'
    };
  }

  if (timeoutViolations >= 2) {
    return {
      shouldTerminate: true,
      reason: 'timeout_violations',
      explanation: 'Interview ended early due to repeated timeout violations.'
    };
  }

  if (averageScore < 3) {
    return {
      shouldTerminate: true,
      reason: 'extremely_low_average_score',
      explanation: 'Interview ended early because the running average score became extremely low.'
    };
  }

  if (repeatedIrrelevantResponses >= 2) {
    return {
      shouldTerminate: true,
      reason: 'irrelevant_responses',
      explanation: 'Interview ended early due to repeated irrelevant responses.'
    };
  }

  return {
    shouldTerminate: false,
    reason: '',
    explanation: ''
  };
}

function cleanupStateForTermination(state, termination) {
  return {
    ...state,
    interviewStatus: 'terminated',
    phase: 'terminated',
    terminationReason: termination.reason,
    context: {
      ...(state.context || {}),
      terminationExplanation: termination.explanation
    }
  };
}

module.exports = {
  checkTermination,
  cleanupStateForTermination
};