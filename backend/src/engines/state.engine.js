function shouldTerminateSession(state) {
  const average = state.scores.length ? state.scores.reduce((sum, value) => sum + value, 0) / state.scores.length : 0;

  return state.consecutiveFailures >= 3 || state.timeoutViolations >= 2 || average < 2.5;
}

function createInitialState({ interviewId, difficulty = 'Easy' }) {
  return {
    interviewId,
    currentQuestionIndex: 0,
    difficulty,
    scores: [],
    consecutiveFailures: 0,
    timeoutWarnings: 0,
    timeoutViolations: 0,
    completedQuestions: [],
    strengths: [],
    weaknesses: [],
    readinessScore: 0,
    interviewStatus: 'active',
    context: {}
  };
}

function advanceQuestionState(state, questionId, weightedScore, timerOutcome = {}) {
  const nextConsecutiveFailures = weightedScore < 4 ? state.consecutiveFailures + 1 : 0;
  const nextTimeoutWarnings = state.timeoutWarnings + (timerOutcome.warning ? 1 : 0);
  const nextTimeoutViolations = state.timeoutViolations + (timerOutcome.violation ? 1 : 0);

  return {
    ...state,
    currentQuestionIndex: state.currentQuestionIndex + 1,
    currentQuestionId: questionId,
    askedQuestionIds: [...state.askedQuestionIds, questionId],
    completedQuestions: [...(state.completedQuestions || []), questionId],
    scores: [...state.scores, weightedScore],
    consecutiveFailures: nextConsecutiveFailures,
    timeoutWarnings: nextTimeoutWarnings,
    timeoutViolations: nextTimeoutViolations,
    lastWeightedScore: weightedScore,
    phase: 'waiting_answer',
    interviewStatus: shouldTerminateSession({ ...state, timeoutViolations: nextTimeoutViolations, consecutiveFailures: nextConsecutiveFailures, scores: [...state.scores, weightedScore] }) ? 'terminated' : 'active'
  };
}

module.exports = { shouldTerminateSession, createInitialState, advanceQuestionState };
