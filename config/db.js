const mongoose = require('mongoose');

/**
 * MongoDB Connection Configuration
 * 
 * Connects to MongoDB Atlas using Mongoose with optimized connection pooling.
 * Connection pool is created once and reused throughout the application lifecycle.
 * 
 * Best Practices Applied:
 * - Connection is created once and reused
 * - Appropriate timeouts configured for reliable connections
 * - Automatic reconnection enabled
 */

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      throw new Error('MONGODB_URI environment variable is not set. Please check your .env file.');
    }

    // Connection options optimized for reliable, stable connections
    const mongoOptions = {
      maxPoolSize: 3,              // Appropriate for database-only setup
      minPoolSize: 1,              // Keep at least one connection ready
      maxIdleTimeMS: 30000,        // Close idle connections after 30s
      connectTimeoutMS: 10000,     // Fail fast if connection takes > 10s
      socketTimeoutMS: 45000,      // Socket timeout for long operations
      serverSelectionTimeoutMS: 5000, // Quick failover for replica set issues
      retryWrites: true,           // Enable automatic retry for writes
      w: 'majority',               // Ensure writes are acknowledged by majority
    };

    await mongoose.connect(mongoUri, mongoOptions);

    console.log('✓ MongoDB Connected Successfully');
    console.log(`✓ Database: ${mongoose.connection.name}`);

    // Connection event listeners for monitoring
    mongoose.connection.on('disconnected', () => {
      console.warn('⚠ MongoDB disconnected');
    });

    mongoose.connection.on('error', (err) => {
      console.error('✗ MongoDB connection error:', err.message);
    });

    return mongoose.connection;
  } catch (error) {
    console.error('✗ MongoDB Connection Failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
