function buildQuestionPrompt({ roleTitle, jdAnalysis, resumeAnalysis, difficulty, skillFocus }) {
  return `You are generating one question for a candidate-focused mock interview.
Return STRICT JSON only with keys: questionText, voiceScript, expectedSignals, category, explanation.
Role title: ${roleTitle || 'general software role'}
Difficulty: ${difficulty}
Skill focus: ${skillFocus || 'general'}
Resume analysis: ${JSON.stringify(resumeAnalysis || {})}
JD analysis: ${JSON.stringify(jdAnalysis || {})}`;
}

module.exports = { buildQuestionPrompt };
