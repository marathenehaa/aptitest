
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Database connection
const connectDB = require('./config/db');

// Routes
const authRoutes = require('./routes/authRoutes');
const testAttemptRoutes = require('./routes/testAttemptRoutes');

dotenv.config();

// Connect MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication Routes
app.use('/api/auth', authRoutes);

// Test Attempt Routes
app.use('/api/test-attempts', testAttemptRoutes);

// Home Route
app.get('/', (req, res) => {
    res.send('AptiTest Backend API is Running');
});

// Not Found Route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API route not found'
    });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
