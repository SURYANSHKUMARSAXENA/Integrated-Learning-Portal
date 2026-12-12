const express = require('express');
const router = express.Router();
const { protect, teacher } = require('../middleware/auth');
const { generateChatResponse } = require('../services/aiService');

// @desc    Generate a paper from a natural language prompt
// @route   POST /api/ai/generate-paper
router.post('/generate-paper', protect, teacher, async (req, res) => {
    try {
        const { prompt } = req.body;
        if (!prompt || prompt.trim().length === 0) {
            return res.status(400).json({ message: 'Please provide a prompt describing the paper you want to create.' });
        }

        const result = generateChatResponse(prompt, null);
        res.json(result);
    } catch (error) {
        console.error('AI Generate Error:', error);
        res.status(500).json({ message: 'Error generating paper', error: error.message });
    }
});

// @desc    Chat-style paper refinement (modify existing paper)
// @route   POST /api/ai/chat
router.post('/chat', protect, teacher, async (req, res) => {
    try {
        const { prompt, existingPaper } = req.body;
        if (!prompt || prompt.trim().length === 0) {
            return res.status(400).json({ message: 'Please provide an instruction.' });
        }

        const result = generateChatResponse(prompt, existingPaper);
        res.json(result);
    } catch (error) {
        console.error('AI Chat Error:', error);
        res.status(500).json({ message: 'Error processing request', error: error.message });
    }
});

module.exports = router;
