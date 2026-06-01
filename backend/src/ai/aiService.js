const env = require('../config/env');
const { generateWithGemini } = require('./providers/gemini.provider');

async function runAI(prompt) {
  if (env.AI_PROVIDER !== 'gemini') {
    throw new Error('Gemini is the only supported AI provider in this engine.');
  }

  return generateWithGemini(prompt);
}

module.exports = { runAI };
