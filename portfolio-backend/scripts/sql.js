require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

(async() => {
    const c = await mysql.createConnection({
        host: process.env.MYSQL_HOST,
        user: process.env.MYSQL_USER,
        password: process.env.MYSQL_PASSWORD,
        multipleStatements: true
    });

    try {
        await c.query(fs.readFileSync(path.join(__dirname, '../sql/schema.sql'), 'utf8'));
    } finally {
        await c.end();
    }

    const { sequelize } = require('../models/sequelizeModels');

    try {
        await sequelize.sync();
    } finally {
        await sequelize.close();
    }
})().catch(e => {
    console.error(e);
    process.exitCode = 1;
});