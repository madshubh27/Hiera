const { analyzeJobDescription: analyzeJobDescriptionWithGemini } = require('../ai/gemini.service');

async function analyzeJobDescription(jobDescription) {
  const analysis = await analyzeJobDescriptionWithGemini(jobDescription);

  return {
    rawText: jobDescription,
    parsed: analysis,
    normalizedSkills: analysis.requiredSkills || []
  };
}

module.exports = { analyzeJobDescription };
