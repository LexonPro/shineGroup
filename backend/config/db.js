const mongoose = require('mongoose');

// Prevent unsafe query operators and filter injection globally
mongoose.set('strictQuery', true);
mongoose.set('sanitizeFilter', true);

const connectDB = async (mongoUri) => {
  if (!mongoUri || typeof mongoUri !== 'string') {
    throw new Error('A valid MongoDB connection URI is required.');
  }

  const conn = await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    maxPoolSize: 10,
  });

  console.log(`[DATABASE] MongoDB connected to host: ${conn.connection.host}`);
  return conn;
};

const closeDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close(false);
    console.log('[DATABASE] MongoDB connection closed cleanly.');
  }
};

module.exports = { connectDB, closeDB };
