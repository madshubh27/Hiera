function getDifficultyIndex(difficulty) {
  const order = ['Easy', 'Medium', 'Hard'];
  const index = order.indexOf(difficulty);
  return index === -1 ? 0 : index;
}

function getDifficultyByIndex(index) {
  const order = ['Easy', 'Medium', 'Hard'];
  return order[Math.max(0, Math.min(2, index))];
}

function calculateNextDifficulty({ currentDifficulty = 'Easy', currentScore = 0, recentScores = [] }) {
  const currentIndex = getDifficultyIndex(currentDifficulty);
  const recentAverage = recentScores.length
    ? recentScores.reduce((sum, score) => sum + score, 0) / recentScores.length
    : currentScore;

  if (currentScore >= 8) {
    const nextIndex = Math.min(2, currentIndex + 1);
    const nextDifficulty = getDifficultyByIndex(nextIndex);
    return {
      nextDifficulty,
      changed: nextDifficulty !== currentDifficulty,
      explanation: nextDifficulty === currentDifficulty
        ? 'Difficulty stayed at Hard because the interview already reached the maximum level.'
        : `Difficulty increased from ${currentDifficulty} to ${nextDifficulty} due to strong performance across the last ${Math.min(2, recentScores.length || 1)} question(s).`
    };
  }

  if (currentScore <= 4) {
    const nextIndex = Math.max(0, currentIndex - 1);
    const nextDifficulty = getDifficultyByIndex(nextIndex);
    return {
      nextDifficulty,
      changed: nextDifficulty !== currentDifficulty,
      explanation: nextDifficulty === currentDifficulty
        ? 'Difficulty stayed at Easy because the interview already reached the minimum level.'
        : `Difficulty decreased from ${currentDifficulty} to ${nextDifficulty} after weaker performance.`
    };
  }

  return {
    module.exports = require('./adaptiveDifficultyEngine');
    changed: false,
