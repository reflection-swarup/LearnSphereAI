// =================================================================
// │                  LearnSphere AI - Quiz Routes                 │
// =================================================================
// │ Description: This file contains routes for fetching quiz      │
// │ questions based on a selected role.                           │
// =================================================================

const express = require('express');
const router = express.Router();
const { Question, Role } = require('../models/Quiz');

// -------------------------------------------
// │ ROUTE: GET /api/quiz/:roleId
// │ DESC:  Get all questions for a specific role
// │ ACCESS: Private
// -------------------------------------------
router.get('/:roleId', async (req, res) => {
    try {
        // First, check if we have any questions for this role.
        let questions = await Question.find({ role: req.params.roleId });

        // If no questions exist, let's create role-specific seed data.
        if (questions.length === 0) {
            console.log(`No questions found for role ${req.params.roleId}. Seeding new questions.`);
            
            // Find the role name to decide which questions to seed
            const role = await Role.findById(req.params.roleId);
            if (!role) {
                return res.status(404).json({ msg: 'Role not found' });
            }

            let seedQuestions = [];

            // **FIXED**: Use a switch statement to provide different questions for each role
            switch (role.name) {
                case 'Frontend Developer':
                    seedQuestions = [
                        { text: 'What does CSS stand for?', options: [{ text: 'Cascading Style Sheets', isCorrect: true }, { text: 'Creative Style System', isCorrect: false }], role: req.params.roleId },
                        { text: 'Which hook is used to manage state in a functional React component?', options: [{ text: 'useEffect', isCorrect: false }, { text: 'useState', isCorrect: true }], role: req.params.roleId },
                        { text: 'What is the purpose of a `<span>` tag?', options: [{ text: 'To create a large section', isCorrect: false }, { text: 'To apply styles to a small, inline piece of text', isCorrect: true }], role: req.params.roleId },
                    ];
                    break;
                case 'Backend Developer':
                    seedQuestions = [
                        { text: 'What is a primary key in a SQL database?', options: [{ text: 'A key for opening the database', isCorrect: false }, { text: 'A unique identifier for a record', isCorrect: true }], role: req.params.roleId },
                        { text: 'Which of these is a popular Node.js web framework?', options: [{ text: 'Express.js', isCorrect: true }, { text: 'Django', isCorrect: false }], role: req.params.roleId },
                        { text: 'What does API stand for?', options: [{ text: 'Application Programming Interface', isCorrect: true }, { text: 'Automated Program Interaction', isCorrect: false }], role: req.params.roleId },
                    ];
                    break;
                case 'Data Scientist':
                    seedQuestions = [
                        { text: 'Which language is most commonly used for data science?', options: [{ text: 'Java', isCorrect: false }, { text: 'Python', isCorrect: true }], role: req.params.roleId },
                        { text: 'What is "overfitting" in machine learning?', options: [{ text: 'The model performs too well on new data', isCorrect: false }, { text: 'The model performs well on training data but poorly on new data', isCorrect: true }], role: req.params.roleId },
                        { text: 'What is the purpose of the Pandas library?', options: [{ text: 'For data manipulation and analysis', isCorrect: true }, { text: 'For creating web servers', isCorrect: false }], role: req.params.roleId },
                    ];
                    break;
                case 'DevOps Engineer':
                    seedQuestions = [
                        { text: 'What is Docker used for?', options: [{ text: 'Containerization of applications', isCorrect: true }, { text: 'Editing video files', isCorrect: false }], role: req.params.roleId },
                        { text: 'What does "CI/CD" stand for?', options: [{ text: 'Continuous Integration / Continuous Deployment', isCorrect: true }, { text: 'Constant Interaction / Constant Development', isCorrect: false }], role: req.params.roleId },
                        { text: 'Which of these is a popular cloud provider?', options: [{ text: 'AWS (Amazon Web Services)', isCorrect: true }, { text: 'Adobe', isCorrect: false }], role: req.params.roleId },
                    ];
                    break;
                default:
                    // Fallback generic questions
                    seedQuestions = [{ text: 'What is a variable?', options: [{ text: 'A container for storing data', isCorrect: true }, { text: 'A type of function', isCorrect: false }], role: req.params.roleId }];
            }
            
            await Question.insertMany(seedQuestions);
            questions = await Question.find({ role: req.params.roleId });
        }
        
        res.json(questions);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
