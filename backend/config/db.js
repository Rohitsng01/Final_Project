const mongoose = require('mongoose');

/**
 * MongoDB Connection Configuration with Auto-Reconnect
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    console.error('✗ MONGODB_URI environment variable is not set');
    process.exit(1);
  }

  // Stable connection options
  const options = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 30000, // Wait 30 seconds before failing initial connection
    socketTimeoutMS: 45000,          // Close sockets after 45 seconds of inactivity
    family: 4,                       // Use IPv4, skip trying IPv6
  };

  // Connection Event Listeners
  mongoose.connection.on('connected', () => {
    console.log('✓ MongoDB Connected Successfully');
    console.log(`✓ Database: ${mongoose.connection.name}`);
  });

  mongoose.connection.on('error', (err) => {
    console.error('✗ MongoDB Error:', err.message);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('⚠ MongoDB disconnected! Attempting to reconnect...');
  });

  // Reconnection logic is partially handled by Mongoose automatically when using useUnifiedTopology.
  // However, if the initial connection fails, we need to retry manually.
  
  const connectWithRetry = async () => {
    try {
      await mongoose.connect(mongoUri, options);
    } catch (err) {
      console.error('✗ MongoDB Initial Connection Failed:', err.message);
      console.log('⏳ Retrying connection in 5 seconds...');
      setTimeout(connectWithRetry, 5000);
    }
  };

  // Start the connection process
  await connectWithRetry();
  
  return mongoose.connection;
};

module.exports = connectDB;
