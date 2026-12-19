
const mongoose = require('mongoose');

const testAttemptSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        category: {
            type: String,
            required: true
        },

        totalQuestions: {
            type: Number,
            required: true
        },

        attempted: {
            type: Number,
            required: true
        },

        correctAnswers: {
            type: Number,
            required: true
        },

        incorrectAnswers: {
            type: Number,
            required: true
        },

        unanswered: {
            type: Number,
            required: true
        },

        score: {
            type: Number,
            required: true
        },

        percentage: {
            type: Number,
            required: true
        },

        status: {
            type: String,
            default: 'Completed'
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('TestAttempt', testAttemptSchema);
