const m = require('mongoose');

module.exports = m.model(
    'Project',
    new m.Schema({
        title: { type: String, required: true, trim: true, minlength: 3 },
        description: { type: String, required: true },
        githubUrl: { type: String, match: /^https?:\/\// },
        technologies: { type: [String], default: ['JavaScript'] },
        isFeatured: { type: Boolean, default: false },
        image: String
    }, { timestamps: true })
);