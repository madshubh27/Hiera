const { z } = require('zod');

const objectId = z.string().min(1);

const uploadResumeSchema = z.object({
  body: z.object({
    fullName: z.string().min(2),
    email: z.string().email()
  }),
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough()
});

const uploadJDSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    jobDescription: z.string().min(20)
  }),
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough()
});

const startInterviewSchema = z.object({
  body: z.object({
    candidateId: objectId,
    roleTitle: z.string().min(2),
    resumeAnalysis: z.object({}).passthrough().optional().default({}),
    jdAnalysis: z.object({}).passthrough().optional().default({})
  }),
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough()
});

const generateQuestionSchema = z.object({
  body: z.object({
    interviewId: objectId,
    skillFocus: z.string().optional().default('general')
  }),
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough()
});

const submitAnswerSchema = z.object({
  body: z.object({
    interviewId: objectId,
    questionId: objectId,
    answerText: z.string().min(1),
    timeTakenMs: z.number().nonnegative().optional().default(0),
    transcript: z.string().optional().default(''),
    speechMeta: z.object({}).passthrough().optional().default({})
  }),
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough()
});

const evaluateAnswerSchema = z.object({
  body: z.object({
    interviewId: objectId,
    questionId: objectId,
    answerText: z.string().min(1),
    timeTakenMs: z.number().nonnegative().optional().default(0),
    transcript: z.string().optional().default(''),
    speechMeta: z.object({}).passthrough().optional().default({})
  }),
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough()
});

const updateDifficultySchema = z.object({
  body: z.object({
    interviewId: objectId
  }),
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough()
});

const endInterviewSchema = z.object({
  body: z.object({
    interviewId: objectId,
    reason: z.string().min(1).optional().default('manual_end')
  }),
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough()
});

const finalReportSchema = z.object({
  body: z.object({
    interviewId: objectId
  }),
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough()
});

module.exports = {
  uploadResumeSchema,
  uploadJDSchema,
  startInterviewSchema,
  generateQuestionSchema,
  submitAnswerSchema,
  evaluateAnswerSchema,
  updateDifficultySchema,
  endInterviewSchema,
  finalReportSchema
};
