// =================================================================
// │                  LearnSphere AI - Roles Routes                │
// =================================================================
// │ Description: This file contains routes for fetching career    │
// │ roles for the skill assessment.                               │
// =================================================================

const express = require('express');
const router = express.Router();
const { Role } = require('../models/Quiz');

// -------------------------------------------
// │ ROUTE: GET /api/roles
// │ DESC:  Get all available career roles
// │ ACCESS: Private (requires authentication)
// -------------------------------------------
router.get('/', async (req, res) => {
    try {
        const roles = await Role.find();
        
        // This is a good place to add some seed data if the DB is empty
        if (roles.length === 0) {
            const seedRoles = [
                { name: 'Frontend Developer', description: 'Builds the user interface and experience of web applications.', icon: 'react' },
                { name: 'Backend Developer', description: 'Manages the server, database, and application logic.', icon: 'server' },
                { name: 'Data Scientist', description: 'Analyzes data to extract meaningful insights.', icon: 'database' },
                { name: 'DevOps Engineer', description: 'Manages application deployment, scaling, and infrastructure.', icon: 'cloud' }
            ];
            await Role.insertMany(seedRoles);
            const newRoles = await Role.find();
            return res.json(newRoles);
        }

        res.json(roles);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
