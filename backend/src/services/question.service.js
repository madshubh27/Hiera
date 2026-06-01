const Question = require('../models/Question');
const { generateQuestionPayload } = require('../ai/gemini.service');

async function generateQuestion({ interviewId, roleTitle, jdAnalysis, resumeAnalysis, difficulty, skillFocus, sequenceNumber }) {
  const questionPayload = await generateQuestionPayload({
    roleTitle,
    jdAnalysis,
    resumeAnalysis,
    difficulty,
    skillFocus
  });

  return Question.create({
    interviewId,
    sequenceNumber,
    category: questionPayload.category || skillFocus || 'general',
    difficulty,
    questionText: questionPayload.questionText,
    voiceScript: questionPayload.voiceScript || questionPayload.questionText,
    expectedSignals: questionPayload.expectedSignals || ['clarity', 'technical depth'],
    metadata: {
      provider: questionPayload._meta?.provider || 'gemini',
      explanation: questionPayload.explanation || '',
      skillTags: questionPayload.skillTags || []
    }
  });
}

module.exports = { generateQuestion };
