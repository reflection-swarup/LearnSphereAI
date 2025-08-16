// =================================================================
// │                    LearnSphere AI - Backend                     │
// =================================================================
// │ Description: This file sets up the initial Express.js server, │
// │ connects to MongoDB, and establishes the basic project        │
// │ structure for our AI Learning Path Generator.                 │
// =================================================================

// -------------------------------------------
// │ 1. IMPORTS
// -------------------------------------------
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // To manage environment variables

// -------------------------------------------
// │ 2. INITIALIZE APP
// -------------------------------------------
const app = express();
const PORT = process.env.PORT || 5001;

// -------------------------------------------
// │ 3. MIDDLEWARE
// -------------------------------------------
// Enable Cross-Origin Resource Sharing for frontend requests
app.use(cors());
// Parse incoming JSON requests
app.use(express.json());

// -------------------------------------------
// │ 4. DATABASE CONNECTION
// -------------------------------------------
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/learnSphereDB";

mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("✅ Successfully connected to MongoDB."))
.catch(err => console.error("❌ MongoDB connection error:", err));


// -------------------------------------------
// │ 5. API ROUTES
// -------------------------------------------
// A simple test route to ensure the server is running
app.get('/', (req, res) => {
    res.json({
        message: "Welcome to the LearnSphere AI API! 🚀",
        status: "Server is running smoothly."
    });
});

// Use the authentication routes
app.use('/api/auth', require('./routes/authRoutes'));

// Use the new roles routes
app.use('/api/roles', require('./routes/rolesRoutes'));

// Use the new quiz routes
app.use('/api/quiz', require('./routes/quizRoutes'));

// Use the new AI routes
app.use('/api/ai', require('./routes/aiRoutes'));

// -------------------------------------------
// │ 6. START SERVER
// -------------------------------------------
app.listen(PORT, () => {
    console.log(`🚀 Server is listening on http://localhost:${PORT}`);
});
