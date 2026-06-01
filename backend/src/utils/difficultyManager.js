function nextDifficulty(currentDifficulty, weightedScore) {
  if (weightedScore > 8) {
    return { difficulty: currentDifficulty === 'Easy' ? 'Medium' : 'Hard', reason: 'Strong answer increased difficulty.' };
  }

  if (weightedScore < 4) {
    return { difficulty: currentDifficulty === 'Hard' ? 'Medium' : 'Easy', reason: 'Weak answer decreased difficulty.' };
  }

  return { difficulty: currentDifficulty, reason: 'Difficulty stabilized after a mid-range answer.' };
}

module.exports = { nextDifficulty };
