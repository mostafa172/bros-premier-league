const express = require('express');
const cors = require('cors');
require('dotenv').config();

const playersRoutes = require('./routes/players');
const fixturesRoutes = require('./routes/fixtures');
const tableRoutes = require('./routes/table');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  process.env.CORS_ORIGIN
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Routes
app.use('/api/players', playersRoutes);
app.use('/api/fixtures', fixturesRoutes);
app.use('/api/table', tableRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Bros Premier League API is running' });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Bros Premier League API',
    version: '1.0.0',
    endpoints: {
      players: '/api/players',
      fixtures: '/api/fixtures',
      table: '/api/table',
      health: '/health',
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Bros Premier League API running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔐 CORS Origin: ${process.env.CORS_ORIGIN || 'Not set'}`);
});

module.exports = app;
