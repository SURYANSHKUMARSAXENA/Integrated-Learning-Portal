const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { protect, admin } = require('../middleware/auth');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'supersecretkey_for_jwt', { expiresIn: '30d' });
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email: email?.trim().toLowerCase() });
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // Admin accounts are always approved
        if (user.role !== 'admin') {
            if (user.status === 'pending') {
                return res.status(403).json({
                    status: 'pending',
                    message: 'Your registration request is pending admin approval. You will be able to log in once approved.'
                });
            }
            if (user.status === 'rejected') {
                return res.status(403).json({
                    status: 'rejected',
                    message: `Your registration request was rejected by the admin.${user.rejectionReason ? ' Reason: ' + user.rejectionReason : ''}`
                });
            }
        }

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            status: user.status,
            department: user.department,
            className: user.className,
            semester: user.semester,
            enrollmentNo: user.enrollmentNo,
            designation: user.designation,
            assignedClasses: user.assignedClasses,
            token: generateToken(user._id)
        });
    } catch (error) {
        console.error("Login Error: ", error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Self-signup for new Student or Faculty (Public)
// @route   POST /api/auth/signup
router.post('/signup', async (req, res) => {
    const {
        name,
        email,
        password,
        role,
        department,
        className,
        semester,
        enrollmentNo,
        designation,
        assignedClasses
    } = req.body;

    try {
        if (!name || !email) {
            return res.status(400).json({ message: 'Name and email are required' });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(400).json({ message: 'An account with this email already exists' });
        }

        // Use supplied password or default to '123'
        const rawPassword = (password && password.trim().length > 0) ? password.trim() : '123';
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(rawPassword, salt);

        // Disallow self-registering directly as admin
        const assignedRole = (role === 'teacher' || role === 'student') ? role : 'student';

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: assignedRole,
            status: 'pending', // Requires admin approval
            department: department?.trim() || 'CSE',
            className: className?.trim() || '',
            semester: semester?.trim() || '',
            enrollmentNo: enrollmentNo?.trim() || '',
            designation: designation?.trim() || '',
            assignedClasses: assignedClasses?.trim() || ''
        });

        res.status(201).json({
            message: 'Registration request submitted successfully! Your account is pending admin approval.',
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                status: user.status,
                department: user.department,
                className: user.className,
                enrollmentNo: user.enrollmentNo
            }
        });
    } catch (error) {
        console.error("Signup Error: ", error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Get all registration requests (Admin only)
// @route   GET /api/auth/requests
router.get('/requests', protect, admin, async (req, res) => {
    try {
        const { status } = req.query;
        const query = status && status !== 'all' ? { status } : {};
        // exclude admin from requests list
        query.role = { $ne: 'admin' };

        const requests = await User.find(query).select('-password').sort({ createdAt: -1 });
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Approve registration request (Admin only)
// @route   PUT /api/auth/requests/:id/approve
router.put('/requests/:id/approve', protect, admin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.status = 'approved';
        user.rejectionReason = '';
        await user.save();

        res.json({
            message: `User ${user.email} approved successfully`,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                status: user.status,
                department: user.department,
                className: user.className,
                enrollmentNo: user.enrollmentNo
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Reject registration request (Admin only)
// @route   PUT /api/auth/requests/:id/reject
router.put('/requests/:id/reject', protect, admin, async (req, res) => {
    try {
        const { reason } = req.body;
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.status = 'rejected';
        user.rejectionReason = reason || 'Registration rejected by administrator';
        await user.save();

        res.json({
            message: `User ${user.email} rejected`,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                status: user.status,
                rejectionReason: user.rejectionReason
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Get all users (Admin only)
// @route   GET /api/auth/users
router.get('/users', protect, admin, async (req, res) => {
    try {
        const users = await User.find({}).select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Delete user (Admin only)
// @route   DELETE /api/auth/users/:id
router.delete('/users/:id', protect, admin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        if (user.role === 'admin') {
            return res.status(400).json({ message: 'Cannot delete admin account' });
        }
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: 'User removed successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Admin manually creates a pre-approved user
// @route   POST /api/auth/register
router.post('/register', protect, admin, async (req, res) => {
    const { name, email, password, role, department, className, enrollmentNo, designation } = req.body;
    try {
        const userExists = await User.findOne({ email: email?.trim().toLowerCase() });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const rawPassword = password || '123';
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(rawPassword, salt);

        const user = await User.create({
            name,
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            role: role || 'student',
            status: 'approved', // Admin-created users are pre-approved
            department: department || 'CSE',
            className: className || '',
            enrollmentNo: enrollmentNo || '',
            designation: designation || ''
        });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            status: user.status
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Admin updates user details
// @route   PUT /api/auth/users/:id
router.put('/users/:id', protect, admin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const { name, email, role, department, className, enrollmentNo, designation, assignedClasses, status } = req.body;
        if (name) user.name = name.trim();
        if (email) user.email = email.trim().toLowerCase();
        if (role && user.role !== 'admin') user.role = role;
        if (department) user.department = department.trim();
        if (className !== undefined) user.className = className.trim();
        if (enrollmentNo !== undefined) user.enrollmentNo = enrollmentNo.trim();
        if (designation !== undefined) user.designation = designation.trim();
        if (assignedClasses !== undefined) user.assignedClasses = assignedClasses.trim();
        if (status && user.role !== 'admin') user.status = status;

        await user.save();
        res.json({ message: 'User updated successfully', user });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Admin resets user password
// @route   PUT /api/auth/users/:id/reset-password
router.put('/users/:id/reset-password', protect, admin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const newPassword = req.body.password || '123';
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();

        res.json({ message: `Password for ${user.email} has been reset to "${newPassword}"` });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

module.exports = router;
