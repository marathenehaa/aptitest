
const Question = require('../models/Question');

// ADMIN: Add a new question
const addQuestion = async (req, res) => {
    try {
        const {
            category,
            question,
            options,
            correctAnswer,
            difficulty,
            explanation
        } = req.body;

        const newQuestion = await Question.create({
            category,
            question,
            options,
            correctAnswer,
            difficulty,
            explanation
        });

        res.status(201).json({
            success: true,
            message: 'Question added successfully',
            question: newQuestion
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// ADMIN: Get all questions
const getAllQuestions = async (req, res) => {
    try {
        const questions = await Question.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: questions.length,
            questions
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// STUDENT: Get active questions without correct answers
const getStudentQuestions = async (req, res) => {
    try {
        const { category, difficulty } = req.query;

        const filter = { isActive: true };

        if (category) filter.category = category;
        if (difficulty) filter.difficulty = difficulty;

        const questions = await Question.find(filter)
            .select('-correctAnswer -explanation')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: questions.length,
            questions
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ADMIN: Update a question
const updateQuestion = async (req, res) => {
    try {
        const question = await Question.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!question) {
            return res.status(404).json({
                success: false,
                message: 'Question not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Question updated successfully',
            question
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// ADMIN: Delete a question
const deleteQuestion = async (req, res) => {
    try {
        const question = await Question.findByIdAndDelete(req.params.id);

        if (!question) {
            return res.status(404).json({
                success: false,
                message: 'Question not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Question deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addQuestion,
    getAllQuestions,
    getStudentQuestions,
    updateQuestion,
    deleteQuestion
};
