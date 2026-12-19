const jwt = require('jsonwebtoken');

exports.verifyToken = (q, s, n) => {
    try {
        const h = q.headers.authorization || '';
        if (!h.startsWith('Bearer ')) throw Error();
        q.user = jwt.verify(h.slice(7), process.env.JWT_SECRET, {
            algorithms: ['HS256']
        });
        n();
    } catch (e) {
        s.status(401).json({ error: 'Требуется токен' });
    }
};

exports.requireRole = role => (q, s, n) =>
    q.user.role === role ? n() : s.status(403).json({ error: 'Нет доступа' });