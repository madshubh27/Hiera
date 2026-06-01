const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, unique: true },
    resumeUrl: { type: String, default: '' },
    resumeText: { type: String, default: '' },
    extractedSkills: [{ type: String }],
    experienceSummary: { type: String, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Candidate', candidateSchema);
