const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');
const Course = require('../models/Course');
const { protect, teacher, student } = require('../middleware/auth');

// @desc    Create a new notification (assignment/tutorial)
// @route   POST /api/notifications
router.post('/', protect, teacher, async (req, res) => {
    try {
        const { title, message, type, course } = req.body;
        
        // Verify course exists and belongs to the teacher
        const foundCourse = await Course.findById(course);
        if (!foundCourse || foundCourse.teacher.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized for this course' });
        }

        const notification = new Notification({
            title,
            message,
            type,
            course,
            teacher: req.user._id
        });

        const createdNotification = await notification.save();
        res.status(201).json(createdNotification);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// @desc    Get notifications for a student
// @route   GET /api/notifications/student
router.get('/student', protect, student, async (req, res) => {
    try {
        // Find courses where student is enrolled
        const courses = await Course.find({ students: req.user.studentId });
        const courseIds = courses.map(c => c._id);

        const notifications = await Notification.find({ course: { $in: courseIds } })
            .populate('course', 'name code')
            .populate('teacher', 'name')
            .sort({ createdAt: -1 });

        res.json(notifications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
