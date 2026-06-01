const DIFFICULTY_LEVELS = ['Easy', 'Medium', 'Hard'];

function normalizeDifficulty(difficulty) {
  if (!DIFFICULTY_LEVELS.includes(difficulty)) {
    return 'Easy';
  }

  return difficulty;
}

function getDifficultyIndex(difficulty) {
  return DIFFICULTY_LEVELS.indexOf(normalizeDifficulty(difficulty));
}

function getDifficultyByIndex(index) {
  const boundedIndex = Math.max(0, Math.min(DIFFICULTY_LEVELS.length - 1, index));
  return DIFFICULTY_LEVELS[boundedIndex];
}

function getAverageScore(scores = []) {
  const numericScores = scores.map((score) => Number(score)).filter((score) => Number.isFinite(score));

  if (!numericScores.length) {
    return 0;
  }

  return numericScores.reduce((sum, score) => sum + score, 0) / numericScores.length;
}

function getDifficultyReason({ previousDifficulty, nextDifficulty, score, recentScores = [] }) {
  if (previousDifficulty === nextDifficulty) {
    return `Difficulty remained ${nextDifficulty} because the score ${score.toFixed(2)} was within the stable range.`;
  }

  if (nextDifficulty === 'Easy' && previousDifficulty !== 'Easy') {
    return `Difficulty decreased from ${previousDifficulty} to Easy due to weaker performance across the last ${Math.max(1, recentScores.length)} question(s).`;
  }

  if (nextDifficulty === 'Medium' && previousDifficulty === 'Easy') {
    return `Difficulty increased from Easy to Medium due to strong performance across the last ${Math.max(1, recentScores.length)} question(s).`;
  }

  if (nextDifficulty === 'Hard') {
    return `Difficulty increased from ${previousDifficulty} to Hard due to strong performance across the last ${Math.max(1, recentScores.length)} question(s).`;
  }

  return `Difficulty transitioned from ${previousDifficulty} to ${nextDifficulty} based on deterministic scoring rules.`;
}

function calculateNextDifficulty({
  currentDifficulty = 'Easy',
  currentScore = 0,
  recentScores = []
}) {
  const normalizedDifficulty = normalizeDifficulty(currentDifficulty);
  const score = Number(currentScore) || 0;
  const scoreAverage = getAverageScore(recentScores.length ? recentScores : [score]);
  const referenceScore = recentScores.length >= 2 ? scoreAverage : score;

  if (referenceScore >= 8) {
    if (normalizedDifficulty === 'Easy') {
      return {
        previousDifficulty: normalizedDifficulty,
        nextDifficulty: 'Medium',
        changed: true,
        reason: getDifficultyReason({
          previousDifficulty: normalizedDifficulty,
          nextDifficulty: 'Medium',
          score: referenceScore,
          recentScores
        })
      };
    }

    if (normalizedDifficulty === 'Medium') {
      return {
        previousDifficulty: normalizedDifficulty,
        nextDifficulty: 'Hard',
        changed: true,
        reason: getDifficultyReason({
          previousDifficulty: normalizedDifficulty,
          nextDifficulty: 'Hard',
          score: referenceScore,
          recentScores
        })
      };
    }

    return {
      previousDifficulty: normalizedDifficulty,
      nextDifficulty: 'Hard',
      changed: false,
      reason: getDifficultyReason({
        previousDifficulty: normalizedDifficulty,
        nextDifficulty: 'Hard',
        score: referenceScore,
        recentScores
      })
    };
  }

  if (referenceScore <= 4) {
    if (normalizedDifficulty === 'Hard') {
      return {
        previousDifficulty: normalizedDifficulty,
        nextDifficulty: 'Medium',
        changed: true,
        reason: getDifficultyReason({
          previousDifficulty: normalizedDifficulty,
          nextDifficulty: 'Medium',
          score: referenceScore,
          recentScores
        })
      };
    }

    if (normalizedDifficulty === 'Medium') {
      return {
        previousDifficulty: normalizedDifficulty,
        nextDifficulty: 'Easy',
        changed: true,
        reason: getDifficultyReason({
          previousDifficulty: normalizedDifficulty,
          nextDifficulty: 'Easy',
          score: referenceScore,
          recentScores
        })
      };
    }

    return {
      previousDifficulty: normalizedDifficulty,
      nextDifficulty: 'Easy',
      changed: false,
      reason: getDifficultyReason({
        previousDifficulty: normalizedDifficulty,
        nextDifficulty: 'Easy',
        score: referenceScore,
        recentScores
      })
    };
  }

  return {
    previousDifficulty: normalizedDifficulty,
    nextDifficulty: normalizedDifficulty,
    changed: false,
    reason: getDifficultyReason({
      previousDifficulty: normalizedDifficulty,
      nextDifficulty: normalizedDifficulty,
      score: referenceScore,
      recentScores
    })
  };
}

function transitionDifficulty(state = {}, currentScore = 0, recentScores = []) {
  const result = calculateNextDifficulty({
    currentDifficulty: state.currentDifficulty || state.difficulty || 'Easy',
    currentScore,
    recentScores
  });

  return {
    currentDifficulty: result.nextDifficulty,
    difficultyChanged: result.changed,
    difficultyExplanation: result.reason,
    difficultyDirection: result.changed
      ? (getDifficultyIndex(result.nextDifficulty) > getDifficultyIndex(result.previousDifficulty) ? 'increased' : 'decreased')
      : 'maintained'
  };
}

function explainDifficultyTransition(previousDifficulty, nextDifficulty, score, recentScores = []) {
  return getDifficultyReason({
    previousDifficulty: normalizeDifficulty(previousDifficulty),
    nextDifficulty: normalizeDifficulty(nextDifficulty),
    score: Number(score) || 0,
    recentScores
  });
}

module.exports = {
  DIFFICULTY_LEVELS,
  normalizeDifficulty,
  getDifficultyIndex,
  getDifficultyByIndex,
  getAverageScore,
  calculateNextDifficulty,
  transitionDifficulty,
  explainDifficultyTransition
};