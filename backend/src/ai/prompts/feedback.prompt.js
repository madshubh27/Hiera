function buildFeedbackPrompt({ questionText, answerText, weightedScore, explanation }) {
  return `Provide STRICT JSON only with keys feedback, strengths, weaknesses, nextSteps, explanation.
Question: ${questionText}
Answer: ${answerText}
Score: ${weightedScore}
Scoring explanation: ${explanation || ''}`;
}

module.exports = { buildFeedbackPrompt };
