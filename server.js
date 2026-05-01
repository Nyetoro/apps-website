const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs').promises;
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// ===== Middleware =====
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ===== Logging Middleware =====
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.path}`);
    next();
});

// ===== Routes =====

// Health Check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Contact Form Submission
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // Validation
        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email format'
            });
        }

        // Log the contact message
        const contactData = {
            id: Date.now(),
            name,
            email,
            message,
            timestamp: new Date().toISOString(),
            ipAddress: req.ip,
            userAgent: req.headers['user-agent']
        };

        // Save to JSON file
        const logsDir = path.join(__dirname, 'logs');
        try {
            await fs.mkdir(logsDir, { recursive: true });
        } catch (err) {
            console.error('Error creating logs directory:', err);
        }

        const contactFile = path.join(logsDir, 'contacts.json');
        let contacts = [];

        try {
            const data = await fs.readFile(contactFile, 'utf8');
            contacts = JSON.parse(data);
        } catch (err) {
            console.log('Creating new contacts file');
        }

        contacts.push(contactData);
        await fs.writeFile(contactFile, JSON.stringify(contacts, null, 2));

        // Log success
        console.log(`New contact message from ${email}:`, contactData);

        res.json({
            success: true,
            message: 'Message received successfully',
            id: contactData.id
        });

    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error processing contact form'
        });
    }
});

// Get all contact messages (Admin endpoint)
app.get('/api/admin/contacts', async (req, res) => {
    try {
        const contactFile = path.join(__dirname, 'logs', 'contacts.json');
        const data = await fs.readFile(contactFile, 'utf8');
        const contacts = JSON.parse(data);

        res.json({
            success: true,
            count: contacts.length,
            contacts
        });
    } catch (error) {
        console.error('Error reading contacts:', error);
        res.status(500).json({
            success: false,
            message: 'Error retrieving contacts',
            contacts: []
        });
    }
});

// Project data endpoint
app.get('/api/projects', (req, res) => {
    const projects = [
        {
            id: 1,
            title: 'Responsive E-Commerce',
            description: 'Modern shopping experience with Bootstrap grid system',
            image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db13?auto=format&fit=crop&w=500&q=80',
            technologies: ['Bootstrap', 'Responsive'],
            link: '/pages/project-1.html'
        },
        {
            id: 2,
            title: 'Task Management App',
            description: 'JavaScript-powered productivity application',
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=500&q=80',
            technologies: ['JavaScript', 'Interactive'],
            link: '/pages/project-2.html'
        },
        // Add more projects as needed
    ];

    res.json({
        success: true,
        count: projects.length,
        projects
    });
});

// User activity tracking endpoint
app.post('/api/activity', async (req, res) => {
    try {
        const { action, details } = req.body;

        const activityData = {
            id: Date.now(),
            action,
            details,
            timestamp: new Date().toISOString(),
            ipAddress: req.ip,
            userAgent: req.headers['user-agent']
        };

        // Log activity
        const logsDir = path.join(__dirname, 'logs');
        const activityFile = path.join(logsDir, 'activities.json');

        let activities = [];
        try {
            const data = await fs.readFile(activityFile, 'utf8');
            activities = JSON.parse(data);
        } catch (err) {
            console.log('Creating new activities file');
        }

        activities.push(activityData);
        await fs.writeFile(activityFile, JSON.stringify(activities, null, 2));

        res.json({
            success: true,
            message: 'Activity logged',
            id: activityData.id
        });
    } catch (error) {
        console.error('Activity logging error:', error);
        res.status(500).json({
            success: false,
            message: 'Error logging activity'
        });
    }
});

// Stats endpoint
app.get('/api/stats', async (req, res) => {
    try {
        const logsDir = path.join(__dirname, 'logs');
        let contactCount = 0;
        let activityCount = 0;

        try {
            const contactFile = path.join(logsDir, 'contacts.json');
            const contactData = await fs.readFile(contactFile, 'utf8');
            contactCount = JSON.parse(contactData).length;
        } catch (err) {
            contactCount = 0;
        }

        try {
            const activityFile = path.join(logsDir, 'activities.json');
            const activityData = await fs.readFile(activityFile, 'utf8');
            activityCount = JSON.parse(activityData).length;
        } catch (err) {
            activityCount = 0;
        }

        res.json({
            success: true,
            stats: {
                totalContacts: contactCount,
                totalActivities: activityCount,
                uptime: process.uptime(),
                timestamp: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Error retrieving stats'
        });
    }
});

// Newsletter subscription
app.post('/api/newsletter', async (req, res) => {
    try {
        const { email } = req.body;

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email format'
            });
        }

        const subscriptionData = {
            id: Date.now(),
            email,
            subscriptionDate: new Date().toISOString(),
            status: 'active'
        };

        const logsDir = path.join(__dirname, 'logs');
        const newsletterFile = path.join(logsDir, 'newsletter.json');

        let subscribers = [];
        try {
            const data = await fs.readFile(newsletterFile, 'utf8');
            subscribers = JSON.parse(data);
        } catch (err) {
            console.log('Creating new newsletter file');
        }

        // Check if already subscribed
        if (subscribers.some(sub => sub.email === email)) {
            return res.status(400).json({
                success: false,
                message: 'Email already subscribed'
            });
        }

        subscribers.push(subscriptionData);
        await fs.writeFile(newsletterFile, JSON.stringify(subscribers, null, 2));

        res.json({
            success: true,
            message: 'Subscribed successfully',
            id: subscriptionData.id
        });
    } catch (error) {
        console.error('Newsletter subscription error:', error);
        res.status(500).json({
            success: false,
            message: 'Error processing subscription'
        });
    }
});

// Search projects
app.get('/api/search', (req, res) => {
    const { q } = req.query;

    if (!q) {
        return res.status(400).json({
            success: false,
            message: 'Search query is required'
        });
    }

    // Mock search results
    const results = [
        {
            id: 1,
            title: 'Responsive E-Commerce',
            type: 'project',
            relevance: q.toLowerCase() === 'ecommerce' ? 100 : 50
        },
        {
            id: 2,
            title: 'Task Management App',
            type: 'project',
            relevance: q.toLowerCase() === 'task' ? 100 : 30
        }
    ].filter(item => 
        item.title.toLowerCase().includes(q.toLowerCase())
    ).sort((a, b) => b.relevance - a.relevance);

    res.json({
        success: true,
        query: q,
        resultsCount: results.length,
        results
    });
});

// Serve static files for pages
app.use(express.static(path.join(__dirname)));

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found',
        path: req.path,
        method: req.method
    });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// ===== Start Server =====
const server = app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════╗
║           DevPortfolio Backend Server                      ║
╠════════════════════════════════════════════════════════════╣
║ Server running at: http://localhost:${PORT}                      ║
║ Environment: ${process.env.NODE_ENV || 'development'}                         ║
║ Timestamp: ${new Date().toISOString()}            ║
╚════════════════════════════════════════════════════════════╝
    `);
});

// ===== Graceful Shutdown =====
process.on('SIGTERM', () => {
    console.log('SIGTERM received. Shutting down gracefully...');
    server.close(() => {
        console.log('Server closed');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('SIGINT received. Shutting down gracefully...');
    server.close(() => {
        console.log('Server closed');
        process.exit(0);
    });
});

module.exports = app;
