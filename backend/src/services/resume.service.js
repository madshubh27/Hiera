const Candidate = require('../models/Candidate');
const { extractResumeSkills } = require('../ai/gemini.service');

async function uploadResume({ fullName, email, file }) {
  const resumeText = file ? file.buffer.toString('utf8') : '';
  const analysis = await extractResumeSkills(resumeText);

  const candidate = await Candidate.create({
    fullName,
    email,
    resumeUrl: file ? file.originalname : '',
    resumeText,
    extractedSkills: analysis.skills || [],
    experienceSummary: analysis.summary || ''
  });

  return { candidate, resumeAnalysis: analysis };
}

module.exports = { uploadResume };
