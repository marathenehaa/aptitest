const TestAttempt = require('../models/TestAttempt');

// Save Test Attempt
const saveTestAttempt = async (req, res) => {
    try {
        const {
            category,
            totalQuestions,
            attempted,
            correctAnswers,
            incorrectAnswers,
            unanswered,
            score,
            percentage
        } = req.body;

        if (
            !category ||
            totalQuestions == null ||
            attempted == null ||
            correctAnswers == null ||
            incorrectAnswers == null ||
            unanswered == null ||
            score == null ||
            percentage == null
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all test result details.'
            });
        }

        const values = [
            totalQuestions,
            attempted,
            correctAnswers,
            incorrectAnswers,
            unanswered,
            score,
            percentage
        ];

        if (
            values.some(value => !Number.isFinite(value) || value < 0) ||
            !Number.isInteger(totalQuestions) ||
            !Number.isInteger(attempted) ||
            !Number.isInteger(correctAnswers) ||
            !Number.isInteger(incorrectAnswers) ||
            !Number.isInteger(unanswered) ||
            attempted + unanswered !== totalQuestions ||
            correctAnswers + incorrectAnswers !== attempted ||
            score !== correctAnswers ||
            percentage > 100 ||
            percentage !== Math.round((correctAnswers / totalQuestions) * 100) ||
            totalQuestions === 0
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid test result details.'
            });
        }

        const testAttempt = await TestAttempt.create({
            user: req.user._id,
            category,
            totalQuestions,
            attempted,
            correctAnswers,
            incorrectAnswers,
            unanswered,
            score,
            percentage,
            status: 'Completed'
        });

        res.status(201).json({
            success: true,
            message: 'Test result saved successfully.',
            attempt: testAttempt
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Unable to save test result.',
            error: error.message
        });
    }
};


// Get Logged-in Student Test History
const getMyTestAttempts = async (req, res) => {
    try {
        const attempts = await TestAttempt.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            totalAttempts: attempts.length,
            attempts
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Unable to fetch test history.',
            error: error.message
        });
    }
};

module.exports = {
    saveTestAttempt,
    getMyTestAttempts
};
