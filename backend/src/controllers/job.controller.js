const { asyncHandler } = require('../utils/asyncHandler');
const { analyzeJobDescription } = require('../services/job.service');

const analyzeJDController = asyncHandler(async (req, res) => {
  const job = await analyzeJobDescription(req.body.jobDescription);

  res.status(200).json({ success: true, data: job });
});

module.exports = { analyzeJDController };
