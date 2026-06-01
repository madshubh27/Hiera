function buildEvaluationPrompt({ questionText, answerText, expectedSignals }) {
  return `Evaluate the answer for a mock interview and return STRICT JSON only.
Schema: {"accuracy":0-10,"clarity":0-10,"depth":0-10,"relevance":0-10,"feedback":"string","explanation":"string"}
Question: ${questionText}
Expected signals: ${JSON.stringify(expectedSignals || [])}
Answer: ${answerText}`;
}

module.exports = { buildEvaluationPrompt };
