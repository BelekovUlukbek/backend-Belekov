const r = require('express').Router();
const c = require('../controllers/projectController');
const a = require('../middlewares/authMiddleware');
const axios = require('axios');

const admin = [a.verifyToken, a.requireRole('admin')];

r.get('/', c.getAll);
r.post('/', ...admin, c.create);
r.put('/:id', ...admin, c.update);
r.patch('/:id', ...admin, c.update);
r.delete('/:id', ...admin, c.remove);

r.get('/github/:username', async(q, s) => {
    try {
        const x = await axios.get(
            'https://api.github.com/users/' + encodeURIComponent(q.params.username) + '/repos', { params: { sort: 'updated', per_page: 5 }, timeout: 5000 }
        );
        s.json(
            x.data.map(v => ({
                name: v.name,
                url: v.html_url,
                language: v.language,
                stars: v.stargazers_count
            }))
        );
    } catch (e) {
        s.status(502).json({ error: 'GitHub API' });
    }
});

module.exports = r;