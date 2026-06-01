async function generateWithOpenAI(prompt) {
  return {
    provider: 'openai',
    output: prompt,
    note: 'OpenAI provider stub. Wire the SDK here when API access is configured.'
  };
}

module.exports = { generateWithOpenAI };
