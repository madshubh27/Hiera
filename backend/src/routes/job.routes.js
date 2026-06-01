const router = require('express').Router();
const { validationMiddleware } = require('../middleware/validation.middleware');
const { uploadJDSchema } = require('../validators/interview.validators');
const { analyzeJDController } = require('../controllers/job.controller');

router.post('/analyze', validationMiddleware(uploadJDSchema), analyzeJDController);
router.post('/upload', validationMiddleware(uploadJDSchema), analyzeJDController);

module.exports = router;
