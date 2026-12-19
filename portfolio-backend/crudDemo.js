require('dotenv').config();

const connect = require('./config/mongoClient');

(async() => {
    try {
        const db = await connect();
        const projectsDemo = db.collection('projects_demo');

        const inserted = await projectsDemo.insertOne({
            title: 'AI чат-бот',
            tags: ['Node.js'],
            views: 0
        });

        await projectsDemo.updateOne({ _id: inserted.insertedId }, { $inc: { views: 1 } });

        const matchingProjects = await projectsDemo
            .find({ tags: 'Node.js' })
            .sort({ views: -1 })
            .toArray();

        console.log(matchingProjects);

        const tempDoc = await projectsDemo.insertOne({ title: 'delete demo' });
        await projectsDemo.deleteOne({ _id: tempDoc.insertedId });

        const skills = ['Node.js', 'SQL', 'Express', 'MongoDB', 'Git'].map(name => ({
            name,
            level: 'basic'
        }));

        await db.collection('skills').insertMany(skills);
    } finally {
        await connect.client.close();
    }
})().catch(console.error);