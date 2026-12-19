const r = require('express').Router();

r.get('/skills', (q, s) =>
    s.json({
        filter: q.query.category || 'all',
        skills: ['Node.js', 'Express', 'SQL']
    })
);

r.get('/projects/:id', (q, s) =>
    s.json({
        id: q.params.id,
        name: 'Учебный проект'
    })
);

r.get('/about', (q, s) =>
    s.json({
        name: 'Белеков Улукбек',
        specialization: 'Backend Developer',
        email: 'ulukbek.belekov7@gmail.com',
        github: 'https://github.com/BelekovUlukbek'
    })
);

module.exports = r;