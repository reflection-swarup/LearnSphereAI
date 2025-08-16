// =================================================================
// │                  LearnSphere AI - Quiz Models                 │
// =================================================================
// │ Description: This file defines the schemas for Roles and      │
// │ Questions for the skill assessment quiz.                      │
// =================================================================

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Schema for the Questions
const QuestionSchema = new Schema({
    text: {
        type: String,
        required: true
    },
    // Simple multiple choice options
    options: [{
        text: String,
        isCorrect: Boolean
    }],
    // The role this question belongs to
    role: {
        type: Schema.Types.ObjectId,
        ref: 'Role'
    }
});

// Schema for the Roles (e.g., Frontend Developer, Data Scientist)
const RoleSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
        required: true
    },
    // We can add an icon name for the frontend later
    icon: {
        type: String,
        default: 'code'
    }
});

const Question = mongoose.model('Question', QuestionSchema);
const Role = mongoose.model('Role', RoleSchema);

module.exports = { Question, Role };
