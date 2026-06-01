const mongoose = require('mongoose');

const evaluationSchema = new mongoose.Schema(
  {
    interviewId: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview', required: true },
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
    accuracy: { type: Number, required: true },
    relevance: { type: Number, required: true },
    communication: { type: Number, required: true },
    confidence: { type: Number, required: true },
    timeEfficiency: { type: Number, required: true },
    weightedScore: { type: Number, required: true },
    explanation: { type: String, default: '' },
    feedback: { type: String, default: '' },
    rubric: { type: Object, default: {} }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Evaluation', evaluationSchema);
