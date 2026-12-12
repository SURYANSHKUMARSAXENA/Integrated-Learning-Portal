const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { protect, admin } = require('../middleware/auth');

// Get all courses with populated faculty & subjects
router.get('/', protect, async (req, res) => {
    try {
        const courses = await Course.find()
            .populate('teacher', 'name email department designation')
            .populate('subjects.teacher', 'name email department designation')
            .populate('students', 'name email enrollmentNo className');
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// Create a course/program (Admin only)
router.post('/', protect, admin, async (req, res) => {
    try {
        const { name, code, department, credits, teacher, subjects } = req.body;
        const exists = await Course.findOne({ code: code?.trim().toUpperCase() });
        if (exists) {
            return res.status(400).json({ message: `Course with code ${code} already exists` });
        }

        const course = await Course.create({
            name: name?.trim(),
            code: code?.trim().toUpperCase(),
            department: department?.trim() || 'CSE',
            credits: credits || 160,
            teacher: teacher || undefined,
            subjects: subjects || []
        });

        const populated = await Course.findById(course._id)
            .populate('teacher', 'name email department designation')
            .populate('subjects.teacher', 'name email department designation');

        res.status(201).json(populated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete a course (Admin only)
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }
        await Course.findByIdAndDelete(req.params.id);
        res.json({ message: 'Course deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add a subject under a course with assigned faculty (Admin only)
router.post('/:id/subjects', protect, admin, async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });

        const { name, code, semester, credits, teacher } = req.body;
        if (!name || !code) {
            return res.status(400).json({ message: 'Subject name and code are required' });
        }

        const newSubject = {
            name: name.trim(),
            code: code.trim().toUpperCase(),
            semester: semester || 'Semester 1',
            credits: Number(credits) || 4,
            teacher: teacher && teacher.trim().length > 0 ? teacher : undefined
        };

        course.subjects.push(newSubject);
        await course.save();

        const populated = await Course.findById(course._id)
            .populate('teacher', 'name email department designation')
            .populate('subjects.teacher', 'name email department designation')
            .populate('students', 'name email enrollmentNo className');

        res.status(201).json(populated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Assign / Re-assign faculty to a specific subject (Admin only)
router.put('/:id/subjects/:subjectId/assign-teacher', protect, admin, async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });

        const subject = course.subjects.id(req.params.subjectId);
        if (!subject) return res.status(404).json({ message: 'Subject not found' });

        const { teacherId } = req.body;
        subject.teacher = (teacherId && teacherId !== '') ? teacherId : undefined;
        await course.save();

        const populated = await Course.findById(course._id)
            .populate('teacher', 'name email department designation')
            .populate('subjects.teacher', 'name email department designation')
            .populate('students', 'name email enrollmentNo className');

        res.json({ message: 'Subject faculty updated successfully', course: populated });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Assign / Re-assign Course Coordinator (Admin only)
router.put('/:id/coordinator', protect, admin, async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });

        const { teacherId } = req.body;
        course.teacher = (teacherId && teacherId !== '') ? teacherId : undefined;
        await course.save();

        const populated = await Course.findById(course._id)
            .populate('teacher', 'name email department designation')
            .populate('subjects.teacher', 'name email department designation')
            .populate('students', 'name email enrollmentNo className');

        res.json({ message: 'Course coordinator updated successfully', course: populated });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete a subject from a course (Admin only)
router.delete('/:id/subjects/:subjectId', protect, admin, async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });

        course.subjects = course.subjects.filter(
            sub => sub._id.toString() !== req.params.subjectId
        );
        await course.save();

        const populated = await Course.findById(course._id)
            .populate('teacher', 'name email department designation')
            .populate('subjects.teacher', 'name email department designation')
            .populate('students', 'name email enrollmentNo className');

        res.json({ message: 'Subject removed successfully', course: populated });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Enroll a student in a course
router.post('/:id/enroll', protect, async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });
        
        const { studentId } = req.body;
        if (!course.students.includes(studentId)) {
            course.students.push(studentId);
            await course.save();
        }

        const populated = await Course.findById(course._id)
            .populate('teacher', 'name email department designation')
            .populate('subjects.teacher', 'name email department designation')
            .populate('students', 'name email enrollmentNo className');

        res.json(populated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get courses for logged in student
router.get('/student', protect, async (req, res) => {
    try {
        const courses = await Course.find({ students: req.user._id })
            .populate('teacher', 'name email department designation')
            .populate('subjects.teacher', 'name email department designation');
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get courses & assigned subjects for logged in teacher
router.get('/teacher', protect, async (req, res) => {
    try {
        const courses = await Course.find({
            $or: [
                { teacher: req.user._id },
                { 'subjects.teacher': req.user._id }
            ]
        })
        .populate('teacher', 'name email department designation')
        .populate('subjects.teacher', 'name email department designation')
        .populate('students', 'name email enrollmentNo className');

        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
