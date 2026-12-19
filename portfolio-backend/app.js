require('dotenv').config();

const fs = require('fs');
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const sanitize = require('express-mongo-sanitize');
const swagger = require('swagger-ui-express');
const yaml = require('yamljs');

const Project = require('./models/Project');
const Review = require('./models/Review');
const authMiddleware = require('./middlewares/authMiddleware');
const logger = require('./middlewares/logger');
const upload = require('./middlewares/upload');
const errorHandler = require('./middlewares/errorHandler');

const portfolioRoutes = require('./routes/portfolioRoutes');
const projectRoutes = require('./routes/projects');
const authRoutes = require('./routes/auth');
const sqlRoutes = require('./routes/sql');

const app = express();

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Security & parsing middleware
app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                upgradeInsecureRequests: null
            }
        }
    })
);
app.use(
    cors({
        origin: ['http://localhost:5173', 'http://localhost:3000']
    })
);
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));
app.use(sanitize());

// Logging & static assets
app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));

// Rate limiters
app.use('/api', rateLimit({ windowMs: 900000, limit: 100 }));
app.use('/api/auth/login', rateLimit({ windowMs: 600000, limit: 5 }));

// API documentation
const swaggerDocument = JSON.parse(
    fs.readFileSync(path.join(__dirname, 'docs/swagger.yaml'), 'utf8')
);
app.use('/api-docs', swagger.serve, swagger.setup(swaggerDocument));

// API routes
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/sql', sqlRoutes);

app.post('/test', (req, res) => {
    res.json({ received: req.body });
});

app.get('/api/reviews', async(req, res, next) => {
    try {
        const reviews = await Review.find().populate('projectId');
        res.json(reviews);
    } catch (err) {
        next(err);
    }
});

app.post('/api/reviews', authMiddleware.verifyToken, async(req, res, next) => {
    try {
        const review = await Review.create(req.body);
        res.status(201).json(review);
    } catch (err) {
        next(err);
    }
});

// View routes
app.get('/portfolio', async(req, res, next) => {
    try {
        const projects = await Project.find();
        res.render('portfolio', { projects });
    } catch (err) {
        next(err);
    }
});

app.post(
    '/portfolio/add',
    authMiddleware.verifyToken,
    authMiddleware.requireRole('admin'),
    upload.single('screenshot'),
    async(req, res, next) => {
        try {
            if (!req.file) {
                return res.sendStatus(400);
            }

            await Project.create({
                title: req.body.title,
                description: req.body.description,
                image: '/uploads/' + req.file.filename
            });

            res.redirect('/portfolio');
        } catch (err) {
            next(err);
        }
    }
);

app.use(express.static(path.join(__dirname, 'dist')));

// 404 & centralized error handling
app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

app.use(errorHandler);

module.exports = app;