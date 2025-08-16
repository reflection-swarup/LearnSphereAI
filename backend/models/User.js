// =================================================================
// │                  LearnSphere AI - User Model                  │
// =================================================================
// │ Description: This file defines the schema for a User in our   │
// │ MongoDB database using Mongoose.                              │
// =================================================================

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define the User Schema
const UserSchema = new Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        trim: true, // Removes whitespace from both ends
        unique: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        match: [/.+\@.+\..+/, "Please fill a valid email address"] // Basic email validation
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: 6 // Enforce a minimum password length
    },
    // We will add more fields later, like learning paths
    learningPaths: [{
        type: Schema.Types.ObjectId,
        ref: 'LearningPath' // Reference to another model we will create later
    }]
}, {
    // Automatically add 'createdAt' and 'updatedAt' fields
    timestamps: true
});

// Create and export the User model
const User = mongoose.model('User', UserSchema);
module.exports = User;