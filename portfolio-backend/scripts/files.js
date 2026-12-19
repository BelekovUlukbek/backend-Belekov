const s = require('../services/fileService');

(async() => {
    await s.addProject({ title: 'Portfolio', tech: 'Node.js' });
    console.log(await s.getAllProjects());
})().catch(console.error);