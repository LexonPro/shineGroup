const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shine_group');
    console.log(`[DATABASE] MongoDB Connected successfully to: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[DATABASE ERROR] MongoDB Connection Failed: ${error.message}`);
    // Do not crash the process to prevent Render boot-loops, allowing descriptive debugging and hot-reloads
  }
};

module.exports = connectDB;
