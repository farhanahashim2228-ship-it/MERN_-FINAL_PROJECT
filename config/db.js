const mongoose = require('mongoose');

const connectDB = async () => {
  const primaryURI = process.env.MONGO_URI;
  const localFallbackURI = 'mongodb://127.0.0.1:27017/taskmanager';

  try {
    const conn = await mongoose.connect(primaryURI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log(`MongoDB Connected (Primary): ${conn.connection.host}`);
  } catch (error) {
    console.warn(`Primary Database connection failed (${error.message}). Trying local fallback...`);
    try {
      const conn = await mongoose.connect(localFallbackURI, {
        serverSelectionTimeoutMS: 5000
      });
      console.log(`MongoDB Connected (Local Fallback): ${conn.connection.host}`);
    } catch (fallbackError) {
      console.error(`Fallback Database connection failed: ${fallbackError.message}`);
      console.error('All database connection attempts failed. Exiting...');
      process.exit(1);
    }
  }
};

module.exports = connectDB;
