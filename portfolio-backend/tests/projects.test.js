process.env.JWT_SECRET = 'test-secret-not-for-production';

const request = require('supertest');
const jwt = require('jsonwebtoken');
const P = require('../models/Project');
const U = require('../models/User');
const bcrypt = require('bcrypt');
const app = require('../app');

afterEach(() => jest.restoreAllMocks());

test('skills 200', async() => {
    await request(app).get('/api/portfolio/skills').expect(200);
});

test('projects 200', async() => {
    jest.spyOn(P, 'find').mockReturnValue({ sort: async() => [] });
    await request(app).get('/api/projects').expect(200);
});

test('no token 401', async() => {
    await request(app).post('/api/projects').send({ title: 'Demo' }).expect(401);
});

test('user 403', async() => {
    await request(app)
        .post('/api/projects')
        .set('Authorization', 'Bearer ' + jwt.sign({ role: 'user' }, process.env.JWT_SECRET))
        .send({ title: 'Demo' })
        .expect(403);
});

test('admin missing project 404', async() => {
    jest.spyOn(P, 'findByIdAndDelete').mockResolvedValue(null);
    await request(app)
        .delete('/api/projects/507f1f77bcf86cd799439011')
        .set('Authorization', 'Bearer ' + jwt.sign({ role: 'admin' }, process.env.JWT_SECRET))
        .expect(404);
});

test('register 201', async() => {
    jest.spyOn(U, 'findOne').mockResolvedValue(null);
    jest.spyOn(U, 'create').mockResolvedValue({
        id: '1',
        email: 'test@example.com',
        role: 'user'
    });
    await request(app)
        .post('/api/auth/register')
        .send({ email: 'test@example.com', password: 'password123' })
        .expect(201);
});

test('login 200', async() => {
    jest.spyOn(U, 'findOne').mockResolvedValue({
        id: '1',
        role: 'user',
        passwordHash: await bcrypt.hash('password123', 4)
    });
    await request(app)
        .post('/api/auth/login')
        .send({ email: 'test@example.com', password: 'password123' })
        .expect(200);
});