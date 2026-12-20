
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const connectDB = require('./config/db');

// Import routes
const authRoutes = require('./routes/authRoutes');
const testAttemptRoutes = require('./routes/testAttemptRoutes');
const questionRoutes = require('./routes/questionRoutes');

// Load environment variables
dotenv.config();

// Connect MongoDB
connectDB();

// Initialize Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/test-attempts', testAttemptRoutes);
app.use('/api/questions', questionRoutes);

// Home route
app.get('/', (req, res) => {
    res.send('AptiTest Backend API is Running');
});

// 404 route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API route not found'
    });
});

// Server configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
