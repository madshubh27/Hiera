const router = require('express').Router();

router.use('/resume', require('./resume.routes'));
router.use('/jd', require('./job.routes'));
router.use('/interview', require('./interview.routes'));

module.exports = router;
