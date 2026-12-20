
const express = require('express');
const router = express.Router();

const {
    addQuestion,
    getAllQuestions,
    getStudentQuestions,
    updateQuestion,
    deleteQuestion
} = require('../controllers/questionController');

const {
    protect,
    adminOnly
} = require('../middleware/authMiddleware');

// Admin-only routes
router.post('/', protect, adminOnly, addQuestion);
router.get('/admin/all', protect, adminOnly, getAllQuestions);
router.put('/:id', protect, adminOnly, updateQuestion);
router.delete('/:id', protect, adminOnly, deleteQuestion);

// Student route
router.get('/', protect, getStudentQuestions);

module.exports = router;
