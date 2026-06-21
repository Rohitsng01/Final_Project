/**
 * Main Express Server
 * Complete Food Delivery Backend
 */

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// ============================================
// MIDDLEWARE
// ============================================

// CORS middleware — allow all origins in development
app.use(cors({
  origin: '*',
  credentials: false,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Body parser middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Static files for uploads
app.use('/uploads', express.static('uploads'));

// Request logging
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.path}`);
  
  // Log non-empty bodies (omitting sensitive fields if desired, but this is dev mode)
  if (req.body && Object.keys(req.body).length > 0) {
    const safeBody = { ...req.body };
    if (safeBody.password) safeBody.password = '***';
    console.log(` ↳ BODY: ${JSON.stringify(safeBody)}`);
  }
  
  // Log non-empty queries
  if (req.query && Object.keys(req.query).length > 0) {
    console.log(` ↳ QUERY: ${JSON.stringify(req.query)}`);
  }
  
  next();
});

// ============================================
// ROUTES
// ============================================

app.get('/', (req, res) => res.json({ status: 'OK', message: 'Food Delivery API Running' }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/address', require('./routes/addressRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/superadmin', require('./routes/superAdminRoutes'));
app.use('/api/restaurants', require('./routes/restaurantRoutes'));
app.use('/api/food', require('./routes/foodRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));
app.use('/api/chatbot', require('./routes/chatbotRoutes'));
app.use('/api/ml', require('./routes/mlRoutes'));

// ============================================
// HEALTH CHECK
// ============================================

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running', timestamp: new Date().toISOString() });
});

// ============================================
// ERROR HANDLING MIDDLEWARE
// ============================================

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.path}` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);
  const status = err.status || 500;
  const message = err.message || 'Internal server error';
  res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// ============================================
// START SERVER — with EADDRINUSE auto-recovery
// ============================================

const startServer = (port) => {
  const server = app.listen(port, '0.0.0.0', () => {
    console.log(`
╔════════════════════════════════════════╗
║   🍕 Food Delivery Backend Started     ║
║   Port: ${port}                           ║
║   URL:  http://0.0.0.0:${port}          ║
║   LAN:  http://192.168.29.56:${port}    ║
╚════════════════════════════════════════╝`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      const nextPort = port + 1;
      console.warn(`⚠️  Port ${port} is in use. Trying port ${nextPort}...`);
      server.close();
      startServer(nextPort);
    } else {
      console.error('❌ Server error:', err.message);
      process.exit(1);
    }
  });

  // Graceful shutdown
  const shutdown = () => {
    console.log('\n🛑 Shutting down server...');
    server.close(() => {
      console.log('✅ Server closed cleanly');
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);

  return server;
};

const PORT = parseInt(process.env.PORT || '5000', 10);
startServer(PORT);

module.exports = app;

