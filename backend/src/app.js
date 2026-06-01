const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const env = require('./config/env');
const { loggingMiddleware } = require('./middleware/logging.middleware');
const { apiRateLimit } = require('./middleware/rateLimit.middleware');
const { notFoundHandler, errorHandler } = require('./middleware/error.middleware');
const apiRoutes = require('./routes');

const app = express();

app.use(helmet());
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(loggingMiddleware);
app.use('/api', apiRateLimit);

app.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Interview backend is healthy' });
});

app.use('/api', apiRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
