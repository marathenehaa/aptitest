
import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import './Result.css';

const Result = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const result = location.state;

    // If result data is not available
    if (!result) {
        return (
            <div className="result-page">
                <div className="result-card text-center">
                    <h2>No Result Available</h2>
                    <p>Please complete a test to view your result.</p>
                    <Link to="/categories" className="result-home-btn">
                        Start a Test
                    </Link>
                </div>
            </div>
        );
    }

    const {
        category,
        totalQuestions,
        correctAnswers,
        incorrectAnswers,
        unanswered,
        score,
        percentage
    } = result;

    return (
        <div className="result-page">

            <div className="result-card">

                <div className="result-icon">
                    <i className="bi bi-trophy-fill"></i>
                </div>

                <h1>Test Completed!</h1>
                <p className="result-subtitle">
                    Congratulations! Here is your test performance.
                </p>

                <h3>{category}</h3>

                <div className="result-percentage">
                    {percentage}%
                </div>

                <p className="result-score">
                    Your Score: {score} / {totalQuestions}
                </p>

                <div className="row g-3 result-stats">

                    <div className="col-md-4">
                        <div className="result-stat correct">
                            <h4>{correctAnswers}</h4>
                            <p>Correct Answers</p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="result-stat incorrect">
                            <h4>{incorrectAnswers}</h4>
                            <p>Incorrect Answers</p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="result-stat unanswered">
                            <h4>{unanswered}</h4>
                            <p>Unanswered</p>
                        </div>
                    </div>

                </div>

                <div className="result-buttons">

                    <button
                        className="result-home-btn"
                        onClick={() => navigate('/dashboard')}
                    >
                        Go to Dashboard
                    </button>

                    <button
                        className="result-test-btn"
                        onClick={() => navigate('/categories')}
                    >
                        Try Another Test
                    </button>

                </div>

            </div>

        </div>
    );
};

export default Result;
