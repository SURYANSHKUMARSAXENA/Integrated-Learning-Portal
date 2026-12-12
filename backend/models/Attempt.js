const mongoose = require('mongoose');

const answerDetailSchema = new mongoose.Schema({
    questionId: { type: mongoose.Schema.Types.ObjectId },
    selectedOptionIndex: { type: Number },
    correctOptionIndex: { type: Number },
    isCorrect: { type: Boolean },
    questionText: { type: String },
    options: [{ type: String }],
    topic: { type: String },
    bloomsLevel: { type: String },
    marks: { type: Number },
    explanation: { type: String }
});

const attemptSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    examId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
    answers: [answerDetailSchema],
    totalScore: { type: Number, required: true },
    maxScore: { type: Number, required: true },
    correctAnswers: { type: Number, required: true },
    wrongAnswers: { type: Number, required: true },
    unattempted: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 },
    weakTopics: [{ type: String }],         // Topics where student scored < 50%
    weakBloomsLevels: [{ type: String }],   // Bloom's levels student struggled with
    studyMaterial: [{                        // Personalized study material for weak areas
        topic: { type: String },
        theory: { type: String },
        numericalExample: { type: String }
    }],
    submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Attempt', attemptSchema);
