const { asyncHandler } = require('../utils/asyncHandler');
const {
  startInterview,
  generateNextQuestion,
  submitAndEvaluateAnswer,
  evaluateOnlyAnswer,
  endInterview,
  generateReport
} = require('../services/interview.service');

const startInterviewController = asyncHandler(async (req, res) => {
  const interview = await startInterview(req.validated.body);
  res.status(201).json({ success: true, data: interview });
});

const generateQuestionController = asyncHandler(async (req, res) => {
  const question = await generateNextQuestion(req.validated.body);
  res.status(200).json({ success: true, data: question });
});

const submitAnswerController = asyncHandler(async (req, res) => {
  const evaluation = await submitAndEvaluateAnswer(req.validated.body);
  res.status(200).json({ success: true, data: evaluation });
});

const evaluateAnswerController = asyncHandler(async (req, res) => {
  const evaluation = await evaluateOnlyAnswer(req.validated.body);
  res.status(200).json({ success: true, data: evaluation });
});

const updateDifficultyController = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      message: 'Difficulty is updated automatically from the scoring engine in this starter architecture.'
    }
  });
});

const endInterviewController = asyncHandler(async (req, res) => {
  const interview = await endInterview(req.validated.body);
  res.status(200).json({ success: true, data: interview });
});

const finalReportController = asyncHandler(async (req, res) => {
  const report = await generateReport(req.validated.body);
  res.status(200).json({ success: true, data: report });
});

module.exports = {
  startInterviewController,
  generateQuestionController,
  submitAnswerController,
  evaluateAnswerController,
  updateDifficultyController,
  endInterviewController,
  finalReportController
};
