const mongoose = require('mongoose');

const interviewStateSchema = new mongoose.Schema(
  {
    interviewId: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview', required: true, unique: true },
    candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'Candidate', required: true },
    phase: {
      type: String,
      enum: ['created', 'in_progress', 'waiting_answer', 'evaluating', 'completed', 'terminated'],
      default: 'created'
    },
    currentQuestionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', default: null },
    currentQuestionIndex: { type: Number, default: 0 },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Easy' },
    scores: {
      accuracy: { type: Number, default: 0 },
      clarity: { type: Number, default: 0 },
      depth: { type: Number, default: 0 },
      relevance: { type: Number, default: 0 },
      timeEfficiency: { type: Number, default: 0 },
      total: { type: Number, default: 0 },
      average: { type: Number, default: 0 }
    },
    skillScores: { type: Map, of: Number, default: {} },
    askedQuestionIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
    answeredQuestionIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
    questionHistory: { type: Array, default: [] },
    interviewTimeline: { type: Array, default: [] },
    difficultyHistory: [{ type: Number }],
    consecutiveFailures: { type: Number, default: 0 },
    timeoutWarnings: { type: Number, default: 0 },
    timeoutViolations: { type: Number, default: 0 },
    averageResponseSpeedMs: { type: Number, default: 0 },
    repeatedAnswers: { type: Number, default: 0 },
    repeatedIrrelevantResponses: { type: Number, default: 0 },
    lastWeightedScore: { type: Number, default: 0 },
    readinessScore: { type: Number, default: 0 },
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    terminationReason: { type: String, default: '' },
    interviewStatus: {
      type: String,
      enum: ['created', 'active', 'paused', 'completed', 'terminated'],
      default: 'created'
    },
    context: { type: Object, default: {} }
  },
  { timestamps: true }
);

module.exports = mongoose.model('InterviewState', interviewStateSchema);
