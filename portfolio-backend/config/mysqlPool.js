const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: 'portfolio_sql',
    connectionLimit: 10
});

async function createSqlProject(title, category, repoUrl) {
    const [r] = await pool.execute(
        'INSERT INTO projects (title, category, repo_url) VALUES (?, ?, ?)', [title, category, repoUrl || null]
    );
    return { id: r.insertId, title, category, repoUrl };
}

module.exports = { pool, createSqlProject };