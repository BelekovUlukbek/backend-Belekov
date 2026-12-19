const r = require('express').Router();
const c = require('../controllers/authController');
const a = require('../middlewares/authMiddleware');

r.post('/register', c.register);
r.post('/login', c.login);
r.get('/me', a.verifyToken, (q, s) => s.json(q.user));

module.exports = r;