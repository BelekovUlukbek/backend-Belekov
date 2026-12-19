const s = require('../services/fileService');

module.exports = {
    findAll: s.getAllProjects,
    create: s.addProject,
    remove: s.deleteProjectById,
    async update(id, data) {
        const a = await s.getAllProjects();
        const i = a.findIndex(x => x.id === Number(id));
        if (i < 0) return null;
        a[i] = {...a[i], ...data, id: Number(id) };
        await s.save(a);
        return a[i];
    }
};