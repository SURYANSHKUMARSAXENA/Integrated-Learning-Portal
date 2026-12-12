const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    questionText: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctOptionIndex: { type: Number, required: true },
    co: { type: String, required: true }, // e.g., 'CO1', 'CO2'
    poBloomsLevel: { type: String, required: true }, // e.g., 'K1', 'K2'
    marks: { type: Number, default: 4 }, // 4 marks per correct answer
    topic: { type: String, default: 'General' }, // e.g., 'Normalization', 'SQL Joins'
    explanation: { type: String, default: '' } // Shown to student after submission
});

const examSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    subject: { type: String, default: 'General' }, // e.g., 'DBMS', 'Data Structures'
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    date: { type: Date, default: Date.now },
    duration: { type: Number, required: true }, // in minutes
    negativeMarking: { type: Number, default: 1 }, // default -1 for wrong answer
    questions: [questionSchema]
});

module.exports = mongoose.model('Exam', examSchema);
