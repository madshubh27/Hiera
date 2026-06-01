function buildTimelineEntry({ questionIndex, questionText, difficulty, answerText, evaluation, timing, stateChanges }) {
  return {
    timestamp: new Date().toISOString(),
    questionIndex,
    questionText,
    difficulty,
    answerText,
    evaluation: {
      accuracy: evaluation.accuracy,
      clarity: evaluation.clarity,
      depth: evaluation.depth,
      relevance: evaluation.relevance,
      weightedScore: evaluation.weightedScore,
      feedback: evaluation.feedback
    },
    timing,
    stateChanges,
    summary: `Q${questionIndex} -> ${difficulty} -> Score ${evaluation.weightedScore}${stateChanges.difficultyChanged ? ` -> Difficulty ${stateChanges.difficultyDirection}` : ''}`
  };
}

function appendTimeline(existingTimeline = [], entry) {
  return [...existingTimeline, entry];
}

module.exports = {
  buildTimelineEntry,
  appendTimeline
};