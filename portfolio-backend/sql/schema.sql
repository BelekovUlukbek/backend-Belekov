CREATE DATABASE IF NOT EXISTS portfolio_sql 
    CHARACTER SET utf8mb4 
    COLLATE utf8mb4_unicode_ci;

USE portfolio_sql;

CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(80) NOT NULL,
    repo_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    project_id INT,
    FOREIGN KEY (project_id) 
        REFERENCES projects(id) 
        ON DELETE CASCADE
);

SELECT 
    p.title, 
    s.name
FROM projects p
LEFT JOIN skills s 
    ON p.id = s.project_id;
