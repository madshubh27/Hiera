function getElapsedMs(startedAt, endedAt = new Date()) {
  return Math.max(0, new Date(endedAt).getTime() - new Date(startedAt).getTime());
}

function getTimerBudgetMs(difficulty) {
  const budgets = {
    Easy: 45000,
    Medium: 60000,
    Hard: 75000
  };

  return budgets[difficulty] || budgets.Easy;
}

function evaluateTimePressure(timeTakenMs, timerBudgetMs) {
  const overtimeMs = Math.max(0, timeTakenMs - timerBudgetMs);
  const warning = overtimeMs > 0;
  const violation = timeTakenMs > timerBudgetMs * 1.5;
  const efficiency = warning ? Math.max(0, 10 - Math.ceil((overtimeMs / timerBudgetMs) * 10)) : 10;

  return {
    timerBudgetMs,
    overtimeMs,
    warning,
    violation,
    efficiency
  };
}

module.exports = { getElapsedMs, getTimerBudgetMs, evaluateTimePressure };
