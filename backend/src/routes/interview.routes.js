const router = require('express').Router();
const { validationMiddleware } = require('../middleware/validation.middleware');
const {
  startInterviewSchema,
  generateQuestionSchema,
  submitAnswerSchema,
  evaluateAnswerSchema,
  updateDifficultySchema,
  endInterviewSchema,
  finalReportSchema
} = require('../validators/interview.validators');
const {
  startInterviewController,
  generateQuestionController,
  submitAnswerController,
  evaluateAnswerController,
  updateDifficultyController,
  endInterviewController,
  finalReportController
} = require('../controllers/interview.controller');

router.post('/start', validationMiddleware(startInterviewSchema), startInterviewController);
router.post('/question', validationMiddleware(generateQuestionSchema), generateQuestionController);
router.post('/answer', validationMiddleware(submitAnswerSchema), submitAnswerController);
router.post('/evaluate', validationMiddleware(evaluateAnswerSchema), evaluateAnswerController);
router.patch('/difficulty', validationMiddleware(updateDifficultySchema), updateDifficultyController);
router.patch('/end', validationMiddleware(endInterviewSchema), endInterviewController);
router.get('/report', validationMiddleware(finalReportSchema), finalReportController);

module.exports = router;
