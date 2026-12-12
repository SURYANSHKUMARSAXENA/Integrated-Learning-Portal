const express = require('express');
const router = express.Router();
const Exam = require('../models/Exam');
const { protect, teacher, admin } = require('../middleware/auth');

// @desc    Create a new exam (Admin / Teacher)
// @route   POST /api/exams
router.post('/', protect, teacher, async (req, res) => {
    try {
        const { title, description, subject, duration, negativeMarking, questions } = req.body;
        const exam = await Exam.create({
            title,
            description,
            subject: subject || 'General',
            createdBy: req.user._id,
            duration,
            negativeMarking,
            questions
        });
        res.status(201).json(exam);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Get all exams
// @route   GET /api/exams
router.get('/', protect, async (req, res) => {
    try {
        // If student, return exams without the correct options
        let exams = await Exam.find({}).populate('createdBy', 'name');
        
        if (req.user.role === 'student') {
            exams = exams.map(exam => {
                const safeQuestions = exam.questions.map(q => ({
                    _id: q._id,
                    questionText: q.questionText,
                    options: q.options,
                    marks: q.marks,
                    topic: q.topic,
                    poBloomsLevel: q.poBloomsLevel
                }));
                return {
                    _id: exam._id,
                    title: exam.title,
                    description: exam.description,
                    subject: exam.subject,
                    duration: exam.duration,
                    negativeMarking: exam.negativeMarking,
                    date: exam.date,
                    questions: safeQuestions
                };
            });
        }
        res.json(exams);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Get exam by ID
// @route   GET /api/exams/:id
router.get('/:id', protect, async (req, res) => {
    try {
        const exam = await Exam.findById(req.params.id);
        if (!exam) return res.status(404).json({ message: 'Exam not found' });
        
        if (req.user.role === 'student') {
            const safeQuestions = exam.questions.map(q => ({
                _id: q._id,
                questionText: q.questionText,
                options: q.options,
                marks: q.marks,
                topic: q.topic,
                poBloomsLevel: q.poBloomsLevel
            }));
            return res.json({
                _id: exam._id,
                title: exam.title,
                description: exam.description,
                subject: exam.subject,
                duration: exam.duration,
                negativeMarking: exam.negativeMarking,
                questions: safeQuestions
            });
        }

        res.json(exam);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Update an exam (Teacher/Admin) — for editing AI-generated papers
// @route   PUT /api/exams/:id
router.put('/:id', protect, teacher, async (req, res) => {
    try {
        const exam = await Exam.findById(req.params.id);
        if (!exam) return res.status(404).json({ message: 'Exam not found' });

        // Only the creator or admin can edit
        if (exam.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to edit this exam' });
        }

        const { title, description, subject, duration, negativeMarking, questions } = req.body;
        
        if (title) exam.title = title;
        if (description) exam.description = description;
        if (subject) exam.subject = subject;
        if (duration) exam.duration = duration;
        if (negativeMarking !== undefined) exam.negativeMarking = negativeMarking;
        if (questions) exam.questions = questions;

        await exam.save();
        res.json(exam);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Delete an exam
// @route   DELETE /api/exams/:id
router.delete('/:id', protect, teacher, async (req, res) => {
    try {
        const exam = await Exam.findById(req.params.id);
        if (!exam) return res.status(404).json({ message: 'Exam not found' });

        if (exam.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to delete this exam' });
        }

        await Exam.findByIdAndDelete(req.params.id);
        res.json({ message: 'Exam deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

module.exports = router;
