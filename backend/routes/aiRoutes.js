// =================================================================
// │             LearnSphere AI - AI Routes (Gemini)               │
// =================================================================
// │ Description: This file handles generating a learning path by  │
// │ calling the Google Gemini API.                                │
// =================================================================

const express = require('express');
const router = express.Router();
const axios = require('axios');
require('dotenv').config();

// -------------------------------------------
// │ ROUTE: POST /api/ai/generate-path
// │ DESC:  Generate a learning path using Google Gemini
// │ ACCESS: Private
// -------------------------------------------
router.post('/generate-path', async (req, res) => {
    const { role, score, totalQuestions } = req.body;

    if (!role || score === undefined || !totalQuestions) {
        return res.status(400).json({ msg: 'Missing required data: role, score, and totalQuestions.' });
    }

    const scorePercentage = (score / totalQuestions) * 100;
    let knowledgeLevel = 'Beginner';
    if (scorePercentage > 66) {
        knowledgeLevel = 'Intermediate';
    } else if (scorePercentage > 33) {
        knowledgeLevel = 'Beginner with some knowledge';
    }

    // This is the prompt we send to the AI. It's engineered to ask for a specific JSON structure.
    const prompt = `
        Act as an expert career counselor and tech educator. A user wants to become a "${role.name}". 
        Their current knowledge level, based on a quiz score of ${score} out of ${totalQuestions}, is "${knowledgeLevel}".
        
        Generate a detailed, step-by-step learning path as a JSON array. Do not include any text, markdown formatting, or explanations outside of the raw JSON array itself.
        Each object in the array must have the following properties: "step" (an integer), "title" (a string), and "description" (a string).
        
        The path must be logical, starting from fundamentals and progressing to advanced topics. 
        Tailor the starting point based on their "${knowledgeLevel}" level. For example, an intermediate user might skip very basic topics.
        Create between 5 and 7 steps in the learning path.
    `;

    // **UPDATED**: Changed the model name to a newer, recommended version.
    const geminiApiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${process.env.GEMINI_API_KEY}`;

    try {
        const geminiResponse = await axios.post(
            geminiApiUrl,
            {
                // Gemini uses a 'contents' structure
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }],
                // Add generationConfig to enforce a JSON response
                generationConfig: {
                    responseMimeType: "application/json",
                }
            }
        );
        
        // The response structure for Gemini is different from OpenAI
        let generatedText = geminiResponse.data.candidates[0].content.parts[0].text;
        
        // **UPDATED**: More robust cleaning to handle cases where the AI still includes non-JSON text.
        // Find the start and end of the JSON array.
        const startIndex = generatedText.indexOf('[');
        const endIndex = generatedText.lastIndexOf(']');
        
        if (startIndex === -1 || endIndex === -1) {
            throw new Error("Valid JSON array not found in AI response.");
        }

        const jsonString = generatedText.substring(startIndex, endIndex + 1);

        // Try to parse the cleaned JSON string
        const learningPath = JSON.parse(jsonString);
        res.json(learningPath);

    } catch (error) {
        // This log is crucial for debugging! Check your backend terminal.
        console.error('Error calling Gemini API:', error.response ? error.response.data : error.message);
        res.status(500).json({ msg: 'Failed to generate learning path from AI service.' });
    }
});

module.exports = router;
