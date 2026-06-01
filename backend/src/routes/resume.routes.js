const router = require('express').Router();
const { upload } = require('../middleware/upload.middleware');
const { validationMiddleware } = require('../middleware/validation.middleware');
const { uploadResumeSchema } = require('../validators/interview.validators');
const { uploadResumeController } = require('../controllers/resume.controller');

router.post('/analyze', upload.single('resume'), validationMiddleware(uploadResumeSchema), uploadResumeController);
router.post('/upload', upload.single('resume'), validationMiddleware(uploadResumeSchema), uploadResumeController);

module.exports = router;
