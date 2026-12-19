require('dotenv').config();

const os = require('os');

const MB = 1024 * 1024;
const freeMemMb = (os.freemem() / MB).toFixed(2);
const totalMemMb = (os.totalmem() / MB).toFixed(2);

console.log(
    process.env.APP_NAME,
    process.env.PORT,
    process.version,
    os.platform(),
    process.env.AUTHOR_NAME,
    process.env.GITHUB_URL
);

console.log('RAM MB', freeMemMb, totalMemMb);