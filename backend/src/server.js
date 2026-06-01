const app = require('./app');
const env = require('./config/env');
const { connectDatabase } = require('./config/db');

async function bootstrap() {
  await connectDatabase(env.MONGODB_URI);

  app.listen(env.PORT, () => {
    console.log(`Mock Interview backend listening on port ${env.PORT}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start server', error);
  process.exit(1);
});
