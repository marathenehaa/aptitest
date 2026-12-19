
const express = require('express');

const router = express.Router();

const {
    saveTestAttempt,
    getMyTestAttempts
} = require('../controllers/testAttemptController');

const { protect } = require('../middleware/authMiddleware');

// Save submitted test result
router.post('/', protect, saveTestAttempt);

// Get logged-in student's test history
router.get('/my-attempts', protect, getMyTestAttempts);

module.exports = router;
