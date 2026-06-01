const DEFAULT_BUDGETS_MS = {
  Easy: 45000,
  Medium: 60000,
  Hard: 75000
};

function normalizeDifficulty(difficulty = 'Easy') {
  if (Object.prototype.hasOwnProperty.call(DEFAULT_BUDGETS_MS, difficulty)) {
    return difficulty;
  }

  return 'Easy';
}

function getTimerBudgetMs(difficulty = 'Easy') {
  return DEFAULT_BUDGETS_MS[normalizeDifficulty(difficulty)];
}

function createCountdownTimer({ questionId, difficulty = 'Easy', startedAt = new Date() } = {}) {
  return {
    questionId: questionId || null,
    difficulty: normalizeDifficulty(difficulty),
    startedAt: new Date(startedAt).toISOString(),
    budgetMs: getTimerBudgetMs(difficulty),
    remainingMs: getTimerBudgetMs(difficulty),
    isActive: true
  };
}

function getRemainingTimeMs(timer, now = new Date()) {
  if (!timer || !timer.startedAt || !timer.budgetMs) {
    return 0;
  }

  const elapsedMs = Math.max(0, new Date(now).getTime() - new Date(timer.startedAt).getTime());
  return Math.max(0, timer.budgetMs - elapsedMs);
}

function updateCountdown(timer, now = new Date()) {
  if (!timer) {
    return null;
  }

  const remainingMs = getRemainingTimeMs(timer, now);
  return {
    ...timer,
    remainingMs,
    isActive: remainingMs > 0
  };
}

function detectTimeout(timeTakenMs, budgetMs) {
  const elapsedMs = Math.max(0, Number(timeTakenMs) || 0);
  const budget = Math.max(1, Number(budgetMs) || 1);
  const overtimeMs = Math.max(0, elapsedMs - budget);
  const timedOut = elapsedMs > budget;
  const severeTimeout = elapsedMs > budget * 1.5;

  return {
    timedOut,
    severeTimeout,
    overtimeMs,
    warning: timedOut,
    violation: severeTimeout
  };
}

function calculateOvertimePenalty(timeTakenMs, budgetMs) {
  const timeout = detectTimeout(timeTakenMs, budgetMs);
  const penaltyPoints = timeout.timedOut
    ? Math.min(5, Math.ceil((timeout.overtimeMs / Math.max(1, budgetMs)) * 5))
    : 0;

  return {
    ...timeout,
    budgetMs,
    timeTakenMs: Number(timeTakenMs) || 0,
    penaltyPoints,
    timeEfficiency: Math.max(0, 10 - penaltyPoints),
    explanation: timeout.timedOut
      ? `Answer exceeded the ${budgetMs}ms budget by ${timeout.overtimeMs}ms.${timeout.severeTimeout ? ' This is a timeout violation.' : ' A timeout warning was added.'}`
      : 'Answer completed within the allotted time.'
  };
}

function trackAverageResponse(previousAverageMs = 0, nextResponseMs = 0, count = 1) {
  const safeCount = Math.max(1, Number(count) || 1);
  const safePreviousAverage = Math.max(0, Number(previousAverageMs) || 0);
  const safeNextResponse = Math.max(0, Number(nextResponseMs) || 0);

  if (safeCount === 1) {
    return safeNextResponse;
  }

  return Math.round(((safePreviousAverage * (safeCount - 1)) + safeNextResponse) / safeCount);
}

function calculateTimeEfficiency({ timeTakenMs = 0, budgetMs = 45000 }) {
  const penalty = calculateOvertimePenalty(timeTakenMs, budgetMs);
  return {
    timeEfficiency: penalty.timeEfficiency,
    penaltyPoints: penalty.penaltyPoints,
    overtimeMs: penalty.overtimeMs,
    warning: penalty.warning,
    violation: penalty.violation,
    explanation: penalty.explanation
  };
}

function stopCountdownTimer(timer) {
  if (!timer) {
    return null;
  }

  return {
    ...timer,
    isActive: false,
    remainingMs: 0
  };
}

function timeoutMiddleware(options = {}) {
  const fallbackDifficulty = normalizeDifficulty(options.fallbackDifficulty || 'Easy');

  return function timeoutGuard(req, res, next) {
    const difficulty = normalizeDifficulty(req.body?.difficulty || fallbackDifficulty);
    const timeTakenMs = Number(req.body?.timeTakenMs || 0);
    const budgetMs = Number(req.body?.timerBudgetMs || getTimerBudgetMs(difficulty));
    const timing = calculateOvertimePenalty(timeTakenMs, budgetMs);

    req.timing = timing;

    if (timing.severeTimeout) {
      return res.status(422).json({
        success: false,
        message: 'Timeout abuse detected',
        timing
      });
    }

    next();
  };
}

module.exports = {
  DEFAULT_BUDGETS_MS,
  normalizeDifficulty,
  getTimerBudgetMs,
  createCountdownTimer,
  getRemainingTimeMs,
  updateCountdown,
  detectTimeout,
  calculateOvertimePenalty,
  calculateTimeEfficiency,
  trackAverageResponse,
  stopCountdownTimer,
  timeoutMiddleware
};