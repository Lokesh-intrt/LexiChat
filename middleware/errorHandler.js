const config = require('../config/env.config');

/**
 * Centralized error handling middleware.
 * Ensures internal errors are not leaked to the client in production.
 */
const errorHandler = (err, req, res, next) => {
    console.error(`[Error] ${err.message}`);

    if (config.nodeEnv === 'development') {
        console.error(err.stack);
    }

    const statusCode = err.statusCode || 500;
    const message = err.isOperational
        ? err.message
        : 'Something went wrong. Please try again later.';

    res.status(statusCode).json({
        success: false,
        message: message
    });
};

module.exports = errorHandler;
