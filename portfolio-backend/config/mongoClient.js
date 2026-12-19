const { MongoClient } = require('mongodb');

const client = new MongoClient(
    process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio_db'
);

async function connectDB() {
    await client.connect();
    return client.db('portfolio_db');
}

module.exports = connectDB;
module.exports.client = client;