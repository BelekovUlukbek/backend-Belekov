require('dotenv').config();
const m = require('mongoose');
const U = require('../models/User');
const b = require('bcrypt');

(async() => {
    try {
        if (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD === 'change_this_password') {
            throw Error('Set ADMIN_PASSWORD in .env');
        }
        await m.connect(process.env.MONGO_URI);
        await U.updateOne({ email: process.env.ADMIN_EMAIL }, { $set: { passwordHash: await b.hash(process.env.ADMIN_PASSWORD, 10), role: 'admin' } }, { upsert: true });
        console.log('Admin ready');
    } finally {
        await m.disconnect();
    }
})().catch(e => {
    console.error(e);
    process.exitCode = 1;
});