const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'teacher', 'student'], default: 'student' },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    department: { type: String, default: 'CSE' },
    enrollmentNo: { type: String, default: '' },
    className: { type: String, default: '' },
    semester: { type: String, default: '' },
    designation: { type: String, default: '' },
    assignedClasses: { type: String, default: '' },
    rejectionReason: { type: String, default: '' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
