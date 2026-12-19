const m = require('mongoose');

module.exports = m.model(
    'Review',
    new m.Schema({
        text: { type: String, required: true },
        projectId: { type: m.Schema.Types.ObjectId, ref: 'Project', required: true }
    })
);