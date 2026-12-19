const m = require('multer');
const path = require('path');
const crypto = require('crypto');

module.exports = m({
    storage: m.diskStorage({
        destination: path.join(__dirname, '../public/uploads'),
        filename: (q, f, cb) =>
            cb(
                null,
                crypto.randomUUID() +
                ({
                    'image/png': '.png',
                    'image/jpeg': '.jpg',
                    'image/webp': '.webp'
                }[f.mimetype] || '.bin')
            )
    }),
    fileFilter: (q, f, cb) =>
        cb(null, ['image/png', 'image/jpeg', 'image/webp'].includes(f.mimetype)),
    limits: { fileSize: 2097152 }
});