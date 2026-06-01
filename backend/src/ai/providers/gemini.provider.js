async function generateWithGemini(prompt) {
  return {
    provider: 'gemini',
    output: JSON.stringify({
      rawPrompt: prompt,
      note: 'Gemini provider stub. Replace with SDK call that forces structured JSON output.'
    }),
    json: {
      note: 'Gemini provider stub. Replace with SDK call that forces structured JSON output.'
    }
  };
}

module.exports = { generateWithGemini };
