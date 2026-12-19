const fs = require('fs/promises');
const path = require('path');

const file = path.join(__dirname, '../data/projects.json');

async function getAllProjects() {
    return JSON.parse(await fs.readFile(file, 'utf8'));
}

async function save(items) {
    await fs.writeFile(file, JSON.stringify(items, null, 2));
    await fs.appendFile(
        path.join(__dirname, '../logs.txt'),
        new Date().toISOString() + ' saved\n'
    );
}

async function addProject(data) {
    const items = await getAllProjects();
    const item = {...data, id: Date.now() };
    items.push(item);
    await save(items);
    return item;
}

async function deleteProjectById(id) {
    const items = await getAllProjects();
    const item = items.find(x => x.id === Number(id));
    await save(items.filter(x => x.id !== Number(id)));
    return item;
}

module.exports = {
    getAllProjects,
    addProject,
    deleteProjectById,
    save
};