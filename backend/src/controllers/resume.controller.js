const { asyncHandler } = require('../utils/asyncHandler');
const { uploadResume } = require('../services/resume.service');

const uploadResumeController = asyncHandler(async (req, res) => {
  const result = await uploadResume({
    fullName: req.body.fullName,
    email: req.body.email,
    file: req.file
  });

  res.status(201).json({ success: true, data: result });
});

module.exports = { uploadResumeController };
