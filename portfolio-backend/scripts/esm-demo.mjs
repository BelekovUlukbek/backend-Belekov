import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const raw = await fs.readFile(
    fileURLToPath(new URL('../data/projects.json',
        import.meta.url)),
    'utf8'
);

console.log(JSON.parse(raw));