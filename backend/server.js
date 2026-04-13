// Load environment variables first — before any other imports
require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('./src/config/cors');
const { connectDB } = require('./src/config/db');
const { errorHandler } = require('./src/middleware/errorMiddleware');
const { globalRateLimiter } = require('./src/middleware/rateLimiter');

// Route imports
const chatbotRoutes = require('./src/routes/chatbot');
const leadsRoutes = require('./src/routes/leads');
const authRoutes = require('./src/routes/auth');

const app = express();

// Security headers
app.use(helmet());

// CORS — must be before routes
app.use(cors);

// Body parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false }));

// Global rate limiter
app.use(globalRateLimiter);

// Health check endpoint — Render uses this to verify the server is alive
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Prestige Realty API',
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatbotRoutes);
app.use('/api/leads', leadsRoutes);

// 404 handler — for any route not matched above
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler — must be last
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
  });
};

startServer();
