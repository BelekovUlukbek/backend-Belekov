require('dotenv').config();

const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 3000;

(async() => {
    try {
        if (!process.env.JWT_SECRET) {
            throw new Error('Missing JWT_SECRET. Copy .env.example to .env and configure it.');
        }

        if (!process.env.MONGO_URI) {
            throw new Error('Missing MONGO_URI in environment variables.');
        }

        await mongoose.connect(process.env.MONGO_URI);

        const server = app.listen(PORT, () => {
            console.log(`Server listening on http://localhost:${PORT}`);
        });

        const shutdown = async signal => {
            console.log(`\nReceived ${signal}. Closing server and database connections...`);
            server.close(async() => {
                try {
                    await mongoose.disconnect();
                    console.log('MongoDB connection closed.');
                    process.exit(0);
                } catch (err) {
                    console.error('Error during MongoDB disconnect:', err);
                    process.exit(1);
                }
            });
        };

        process.on('SIGINT', () => shutdown('SIGINT'));
        process.on('SIGTERM', () => shutdown('SIGTERM'));
    } catch (err) {
        console.error('Startup failed:', err);
        process.exitCode = 1;
    }
})();