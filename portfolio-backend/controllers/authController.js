const U = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async(q, s, n) => {
    try {
        const { email, password } = q.body;

        if (
            typeof email !== 'string' ||
            !/^\S+@\S+\.\S+$/.test(email) ||
            typeof password !== 'string' ||
            password.length < 8 ||
            Buffer.byteLength(password) > 72
        ) {
            return s.status(400).json({ error: 'Email или пароль некорректен' });
        }

        if (await U.findOne({ email: email.toLowerCase() })) {
            return s.status(409).json({ error: 'Email уже зарегистрирован' });
        }

        const u = await U.create({
            email,
            passwordHash: await bcrypt.hash(password, 10),
            role: 'user'
        });

        s.status(201).json({ id: u.id, email: u.email, role: u.role });
    } catch (e) {
        n(e);
    }
};

exports.login = async(q, s, n) => {
    try {
        const { email, password } = q.body;

        if (typeof email !== 'string' || typeof password !== 'string') {
            return s.sendStatus(400);
        }

        const u = await U.findOne({ email: email.toLowerCase() });

        if (!u || !(await bcrypt.compare(password, u.passwordHash))) {
            return s.status(401).json({ error: 'Неверные данные' });
        }

        s.json({
            token: jwt.sign({ id: u.id, role: u.role },
                process.env.JWT_SECRET, { expiresIn: '2h' }
            )
        });
    } catch (e) {
        n(e);
    }
};