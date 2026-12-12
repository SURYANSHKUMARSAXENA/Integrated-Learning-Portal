const express = require('express');
const router = express.Router();
const StudyMaterial = require('../models/StudyMaterial');
const Course = require('../models/Course');
const { protect } = require('../middleware/auth');

// Get study materials for teacher (their uploaded materials)
router.get('/teacher', protect, async (req, res) => {
    try {
        const materials = await StudyMaterial.find({ teacher: req.user._id })
            .populate('course', 'name code')
            .sort({ createdAt: -1 });
        res.json(materials);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get study materials for student (materials for their enrolled courses)
router.get('/student', protect, async (req, res) => {
    try {
        const studentCourses = await Course.find({ students: req.user._id }).select('_id');
        const courseIds = studentCourses.map(c => c._id);
        const materials = await StudyMaterial.find({ course: { $in: courseIds } })
            .populate('course', 'name code')
            .populate('teacher', 'name email')
            .sort({ createdAt: -1 });
        res.json(materials);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get study materials for a specific course
router.get('/course/:courseId', protect, async (req, res) => {
    try {
        const materials = await StudyMaterial.find({ course: req.params.courseId })
            .populate('teacher', 'name')
            .sort({ createdAt: -1 });
        res.json(materials);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create study material (Teacher/Admin)
router.post('/', protect, async (req, res) => {
    try {
        if (req.user.role === 'student') {
            return res.status(403).json({ message: 'Not authorized' });
        }
        const material = await StudyMaterial.create({
            ...req.body,
            teacher: req.user._id
        });
        res.status(201).json(material);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete study material
router.delete('/:id', protect, async (req, res) => {
    try {
        if (req.user.role === 'student') {
            return res.status(403).json({ message: 'Not authorized' });
        }
        await StudyMaterial.findByIdAndDelete(req.params.id);
        res.json({ message: 'Material deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
