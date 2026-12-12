const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    subject: { type: String, default: '' },
    date: { type: Date, required: true },
    records: [{
        student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        status: { type: String, enum: ['present', 'absent', 'late'], default: 'present' }
    }]
});

module.exports = mongoose.model('Attendance', attendanceSchema);
