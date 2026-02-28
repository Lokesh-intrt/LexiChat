const app = require('./app');
const config = require('./config/env.config');

const PORT = config.port || 5000;

const server = app.listen(PORT, () => {
    console.log(`🚀 Server running in ${config.nodeEnv} mode on port ${PORT}`);
});

// Graceful shutdown handling for unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
    console.log(`[Unhandled Rejection] Error: ${err.message}`);
    // Close server & exit process
    server.close(() => process.exit(1));
});
