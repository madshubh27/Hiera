const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema(
  {
    candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'Candidate', required: true },
    resumeAnalysis: { type: Object, default: {} },
    jdAnalysis: { type: Object, default: {} },
    roleTitle: { type: String, default: '' },
    conversationHistory: { type: Array, default: [] },
    status: {
      type: String,
      enum: ['draft', 'active', 'completed', 'terminated'],
      default: 'draft'
    },
    currentDifficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Easy' },
    currentQuestionIndex: { type: Number, default: 0 },
    totalScore: { type: Number, default: 0 },
    readinessScore: { type: Number, default: 0 },
    timeoutWarnings: { type: Number, default: 0 },
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    finalReport: { type: Object, default: {} },
    terminationReason: { type: String, default: '' },
    startedAt: { type: Date },
    endedAt: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Interview', interviewSchema);
