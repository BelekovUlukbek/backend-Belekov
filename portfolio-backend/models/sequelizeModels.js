const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(
    'portfolio_sql',
    process.env.MYSQL_USER,
    process.env.MYSQL_PASSWORD, {
        host: process.env.MYSQL_HOST,
        dialect: 'mysql',
        logging: false
    }
);

const Category = sequelize.define('Category', {
    name: { type: DataTypes.STRING, unique: true, allowNull: false }
});

const Project = sequelize.define(
    'Project', {
        title: { type: DataTypes.STRING, allowNull: false },
        description: DataTypes.TEXT,
        budget: DataTypes.DECIMAL(10, 2)
    }, { tableName: 'orm_projects' }
);

const Tag = sequelize.define('Tag', {
    name: DataTypes.STRING
});

Category.hasMany(Project, { foreignKey: 'categoryId', onDelete: 'CASCADE' });
Project.belongsTo(Category, { foreignKey: 'categoryId' });
Project.belongsToMany(Tag, { through: 'ProjectTags' });
Tag.belongsToMany(Project, { through: 'ProjectTags' });

module.exports = { sequelize, Category, Project, Tag };