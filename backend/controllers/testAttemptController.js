
const TestAttempt = require('../models/TestAttempt');
const Question = require('../models/Question');

// Save Test Attempt
const saveTestAttempt = async (req, res) => {
    try {
        const { category, answers } = req.body;

        if (!category || !Array.isArray(answers)) {
            return res.status(400).json({
                success: false,
                message: 'Category and answers are required.'
            });
        }

        if (!answers.every(item =>
            item &&
            typeof item.questionId === 'string' &&
            Number.isInteger(item.selectedOptionIndex) &&
            item.selectedOptionIndex >= 0 &&
            item.selectedOptionIndex <= 3
        )) {
            return res.status(400).json({
                success: false,
                message: 'Invalid answer format.'
            });
        }

        const questionIds = answers.map(item => item.questionId);

        // Prevent duplicate question submissions
        if (new Set(questionIds).size !== questionIds.length) {
            return res.status(400).json({
                success: false,
                message: 'Duplicate question answers found.'
            });
        }

        // Fetch all active questions in this category
        const questions = await Question.find({
            category,
            isActive: true
        }).select('correctAnswer');

        if (questions.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'No active questions found.'
            });
        }

        const questionMap = new Map(
            questions.map(question => [
                question._id.toString(),
                question.correctAnswer
            ])
        );

        // Verify submitted question IDs belong to this category
        for (const answer of answers) {
            if (!questionMap.has(answer.questionId)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid question submitted.'
                });
            }
        }

        const totalQuestions = questions.length;
        const attempted = answers.length;

        let correctAnswers = 0;

        answers.forEach(answer => {
            if (
                questionMap.get(answer.questionId) ===
                answer.selectedOptionIndex
            ) {
                correctAnswers++;
            }
        });

        const incorrectAnswers = attempted - correctAnswers;
        const unanswered = totalQuestions - attempted;

        const score = correctAnswers;

        const percentage = Math.round(
            (correctAnswers / totalQuestions) * 100
        );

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
        console.error('Save Test Attempt Error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to save test result.'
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
            message: 'Unable to fetch test history.'
        });
    }
};

module.exports = {
    saveTestAttempt,
    getMyTestAttempts
};
