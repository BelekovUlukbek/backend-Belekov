const r = require('express').Router();
const { pool, createSqlProject } = require('../config/mysqlPool');
const { Category, Project, Tag, sequelize } = require('../models/sequelizeModels');
const { Op } = require('sequelize');
const a = require('../middlewares/authMiddleware');

const admin = [a.verifyToken, a.requireRole('admin')];
const wrap = f => (q, s, n) => Promise.resolve(f(q, s)).catch(n);

r.get(
    '/projects',
    wrap(async(q, s) => {
        const [x] = q.query.category ?
            await pool.execute('SELECT * FROM projects WHERE category=?', [q.query.category]) :
            await pool.execute('SELECT * FROM projects');
        s.json(x);
    })
);

r.post(
    '/projects',
    ...admin,
    wrap(async(q, s) =>
        s.status(201).json(await createSqlProject(q.body.title, q.body.category, q.body.repoUrl))
    )
);

r.put(
    '/projects/:id',
    ...admin,
    wrap(async(q, s) => {
        const [x] = await pool.execute(
            'UPDATE projects SET title=?,category=?,repo_url=? WHERE id=?', [q.body.title, q.body.category, q.body.repoUrl || null, q.params.id]
        );
        s.sendStatus(x.affectedRows ? 200 : 404);
    })
);

r.delete(
    '/projects/:id',
    ...admin,
    wrap(async(q, s) => {
        const [x] = await pool.execute('DELETE FROM projects WHERE id=?', [q.params.id]);
        s.sendStatus(x.affectedRows ? 200 : 404);
    })
);

r.get(
    '/orm/projects',
    wrap(async(q, s) => {
        const where = {};
        if (q.query.min && q.query.max) {
            where.budget = {
                [Op.between]: [Number(q.query.min), Number(q.query.max)] };
        }
        s.json(await Project.findAll({ where, include: [Category, Tag] }));
    })
);

r.post(
    '/orm/categories',
    ...admin,
    wrap(async(q, s) => s.status(201).json(await Category.create({ name: q.body.name })))
);

r.post(
    '/orm/projects',
    ...admin,
    wrap(async(q, s) => s.status(201).json(await Project.create(q.body)))
);

r.post(
    '/orm/transaction',
    ...admin,
    wrap(async(q, s) => {
        const x = await sequelize.transaction(async t => {
            const c = await Category.create({ name: q.body.category }, { transaction: t });
            return Project.create({ title: q.body.title, categoryId: c.id }, { transaction: t });
        });
        s.status(201).json(x);
    })
);

module.exports = r;