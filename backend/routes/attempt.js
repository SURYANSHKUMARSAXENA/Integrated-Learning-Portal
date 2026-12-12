const express = require('express');
const router = express.Router();
const Attempt = require('../models/Attempt');
const Exam = require('../models/Exam');
const { protect } = require('../middleware/auth');
const { getStudyMaterial } = require('../services/studyMaterialService');

// @desc    Submit an exam attempt — returns instant detailed results with weakness analysis
// @route   POST /api/attempts
router.post('/', protect, async (req, res) => {
    try {
        const { examId, answers } = req.body;
        
        const exam = await Exam.findById(examId);
        if (!exam) return res.status(404).json({ message: 'Exam not found' });

        let totalScore = 0;
        let correctAnswers = 0;
        let wrongAnswers = 0;
        let unattempted = 0;
        let maxScore = 0;

        // Track per-topic and per-bloom's performance
        const topicStats = {};  // { topic: { correct: 0, total: 0 } }
        const bloomsStats = {}; // { level: { correct: 0, total: 0 } }

        // Build detailed answer records
        const detailedAnswers = exam.questions.map(question => {
            maxScore += question.marks;

            const studentAnswer = answers.find(a => a.questionId === question._id.toString());
            const selectedIndex = studentAnswer ? studentAnswer.selectedOptionIndex : null;
            const isCorrect = selectedIndex !== null && selectedIndex !== undefined && selectedIndex === question.correctOptionIndex;
            const isAttempted = selectedIndex !== null && selectedIndex !== undefined;

            // Update score
            if (isCorrect) {
                totalScore += question.marks;
                correctAnswers++;
            } else if (isAttempted) {
                totalScore -= exam.negativeMarking;
                wrongAnswers++;
            } else {
                unattempted++;
            }

            // Track topic performance
            const topic = question.topic || 'General';
            if (!topicStats[topic]) topicStats[topic] = { correct: 0, total: 0 };
            topicStats[topic].total++;
            if (isCorrect) topicStats[topic].correct++;

            // Track bloom's level performance
            const bloom = question.poBloomsLevel || 'K1';
            if (!bloomsStats[bloom]) bloomsStats[bloom] = { correct: 0, total: 0 };
            bloomsStats[bloom].total++;
            if (isCorrect) bloomsStats[bloom].correct++;

            return {
                questionId: question._id,
                selectedOptionIndex: selectedIndex,
                correctOptionIndex: question.correctOptionIndex,
                isCorrect,
                questionText: question.questionText,
                options: question.options,
                topic,
                bloomsLevel: bloom,
                marks: question.marks,
                explanation: question.explanation || ''
            };
        });

        // Ensure totalScore doesn't go below 0
        if (totalScore < 0) totalScore = 0;

        // Calculate percentage
        const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

        // Identify weak topics (< 50% correct)
        const weakTopics = [];
        for (const [topic, stats] of Object.entries(topicStats)) {
            const topicPercentage = stats.total > 0 ? (stats.correct / stats.total) * 100 : 0;
            if (topicPercentage < 50) {
                weakTopics.push(topic);
            }
        }

        // Identify weak Bloom's levels (< 50% correct)
        const weakBloomsLevels = [];
        for (const [level, stats] of Object.entries(bloomsStats)) {
            const levelPercentage = stats.total > 0 ? (stats.correct / stats.total) * 100 : 0;
            if (levelPercentage < 50) {
                weakBloomsLevels.push(level);
            }
        }

        // Get study material for weak topics
        const studyMaterialData = getStudyMaterial(exam.subject || 'DBMS', weakTopics);

        // Create the attempt record
        const attempt = await Attempt.create({
            studentId: req.user._id,
            examId,
            answers: detailedAnswers,
            totalScore,
            maxScore,
            correctAnswers,
            wrongAnswers,
            unattempted,
            percentage,
            weakTopics,
            weakBloomsLevels,
            studyMaterial: studyMaterialData
        });

        // Return full detailed result for instant display
        res.status(201).json({
            _id: attempt._id,
            totalScore,
            maxScore,
            correctAnswers,
            wrongAnswers,
            unattempted,
            percentage,
            answers: detailedAnswers,
            weakTopics,
            weakBloomsLevels,
            studyMaterial: studyMaterialData,
            topicStats,
            bloomsStats,
            examTitle: exam.title,
            examSubject: exam.subject
        });
    } catch (error) {
        console.error('Attempt submission error:', error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Get user attempts (Students)
// @route   GET /api/attempts/my
router.get('/my', protect, async (req, res) => {
    try {
        const attempts = await Attempt.find({ studentId: req.user._id }).populate('examId', 'title date subject');
        res.json(attempts);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Get a specific attempt by ID (for viewing past results)
// @route   GET /api/attempts/:id
router.get('/:id', protect, async (req, res) => {
    try {
        const attempt = await Attempt.findById(req.params.id).populate('examId', 'title date subject');
        if (!attempt) return res.status(404).json({ message: 'Attempt not found' });

        // Verify the student owns this attempt
        if (attempt.studentId.toString() !== req.user._id.toString() && req.user.role === 'student') {
            return res.status(403).json({ message: 'Not authorized to view this attempt' });
        }

        res.json(attempt);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
