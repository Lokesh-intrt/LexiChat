const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const config = require('./config/env.config');
const legalRoutes = require('./routes/legal.routes');
const errorHandler = require('./middleware/errorHandler');

// Initialize Express app
const app = express();

// 1. Security Middleware - helmet helps secure Express apps by setting various HTTP headers
app.use(helmet());

// 2. CORS - Cross-Origin Resource Sharing
app.use(cors({
    origin: config.corsOrigin,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// 3. Rate Limiting to prevent abuse
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes window
    max: 100, // Limit each IP to 100 requests per `window`
    message: {
        success: false,
        message: 'Too many requests from this IP, please try again after 15 minutes'
    },
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});
// Apply rate limiter to all API requests
app.use('/api', apiLimiter);

// 4. Body Parser config - restrict payload size to prevent DOS (e.g., extremely long prompts)
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// 5. Routes mapping
app.use('/api', legalRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ success: true, message: 'API is running' });
});

// Handle unknown routes
app.use('/', (req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' });
});

// 6. Centralized Error Handling Middleware (Must be the last middleware)
app.use(errorHandler);

module.exports = app;
