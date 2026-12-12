const express = require('express');
const router = express.Router();
const Attempt = require('../models/Attempt');
const Exam = require('../models/Exam');
const User = require('../models/User');
const { protect, admin, teacher } = require('../middleware/auth');

// @desc    Get overall student performance (Leaderboard for a specific exam)
// @route   GET /api/reports/exam/:examId
router.get('/exam/:examId', protect, teacher, async (req, res) => {
    try {
        const attempts = await Attempt.find({ examId: req.params.examId })
            .populate('studentId', 'name enrollmentNo department')
            .sort({ totalScore: -1 }); // sort descending by score

        res.json(attempts);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Get reports by specific date range
// @route   GET /api/reports/date
router.get('/date', protect, admin, async (req, res) => {
    try {
        const { startDate, endDate } = req.query;
        if (!startDate || !endDate) return res.status(400).json({ message: 'Start and end dates are required' });

        const attempts = await Attempt.find({
            submittedAt: {
                $gte: new Date(startDate),
                $lte: new Date(endDate)
            }
        })
        .populate('studentId', 'name enrollmentNo')
        .populate('examId', 'title');

        res.json(attempts);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Get overall performance of all students
// @route   GET /api/reports/overall
router.get('/overall', protect, admin, async (req, res) => {
    try {
        const attempts = await Attempt.aggregate([
            {
                $group: {
                    _id: "$studentId",
                    totalExamsTaken: { $sum: 1 },
                    averageScore: { $avg: "$totalScore" },
                    highestScore: { $max: "$totalScore" }
                }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "_id",
                    foreignField: "_id",
                    as: "studentInfo"
                }
            },
            { $unwind: "$studentInfo" },
            {
                $project: {
                    _id: 1,
                    totalExamsTaken: 1,
                    averageScore: 1,
                    highestScore: 1,
                    "studentInfo.name": 1,
                    "studentInfo.enrollmentNo": 1,
                    "studentInfo.department": 1
                }
            },
            { $sort: { averageScore: -1 } }
        ]);
        res.json(attempts);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

module.exports = router;
