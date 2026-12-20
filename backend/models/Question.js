
const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
    {
        category: {
            type: String,
            required: true,
            enum: [
                'Quantitative Aptitude',
                'Logical Reasoning',
                'Verbal Ability',
                'Data Interpretation',
                'Technical MCQs',
                'Programming'
            ]
        },

        question: {
            type: String,
            required: true,
            trim: true
        },

        options: {
            type: [String],
            required: true,
            validate: {
                validator: function (options) {
                    return options.length === 4;
                },
                message: 'A question must have exactly 4 options.'
            }
        },

        correctAnswer: {
            type: Number,
            required: true,
            min: 0,
            max: 3
        },

        difficulty: {
            type: String,
            enum: ['Beginner', 'Intermediate', 'Advanced'],
            default: 'Beginner'
        },

        explanation: {
            type: String,
            default: ''
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Question', questionSchema);
