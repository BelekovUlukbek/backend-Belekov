const P = require('../models/Project');
const E = require('../utils/AppError');

exports.getAll = async(q, s, n) => {
    try {
        s.json(await P.find().sort({ createdAt: -1 }));
    } catch (e) {
        n(e);
    }
};

exports.create = async(q, s, n) => {
    try {
        s.status(201).json(await P.create(q.body));
    } catch (e) {
        n(e);
    }
};

exports.update = async(q, s, n) => {
    try {
        const x = await P.findByIdAndUpdate(
            q.params.id,
            q.body, { new: true, runValidators: true }
        );

        if (!x) throw new E('Проект не найден', 404);

        s.json(x);
    } catch (e) {
        n(e);
    }
};

exports.remove = async(q, s, n) => {
    try {
        if (!await P.findByIdAndDelete(q.params.id)) throw new E('Проект не найден', 404);

        s.json({ message: 'Проект удален' });
    } catch (e) {
        n(e);
    }
};