const mongoose = require('mongoose');

async function connectDatabase(mongoUri) {
  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUri, {
    autoIndex: true
  });
}

module.exports = { connectDatabase };
