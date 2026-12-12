const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const { protect } = require('../middleware/auth');

// Mark attendance for a course on a specific date (Teacher)
router.post('/', protect, async (req, res) => {
    try {
        if (req.user.role === 'student') {
            return res.status(403).json({ message: 'Not authorized' });
        }
        const { course, date, records, subject } = req.body;
        
        let query = { course, date };
        if (subject) query.subject = subject;

        let attendance = await Attendance.findOne(query);
        if (attendance) {
            attendance.records = records;
            if (subject) attendance.subject = subject;
            await attendance.save();
        } else {
            attendance = await Attendance.create({ course, date, records, subject: subject || '' });
        }
        res.status(201).json(attendance);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get attendance for a course on a date
router.get('/course/:courseId/:date', protect, async (req, res) => {
    try {
        const attendance = await Attendance.findOne({ 
            course: req.params.courseId, 
            date: req.params.date 
        }).populate('records.student', 'name enrollmentNo');
        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all attendance records for a student in a specific course
router.get('/student/:courseId', protect, async (req, res) => {
    try {
        const attendances = await Attendance.find({ course: req.params.courseId });
        
        const studentRecords = attendances.map(a => {
            const record = a.records.find(r => r.student.toString() === req.user._id.toString());
            return {
                date: a.date,
                status: record ? record.status : 'N/A'
            };
        });
        
        res.json(studentRecords);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
