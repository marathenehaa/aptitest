
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Performance.css';

const Performance = () => {

    const navigate = useNavigate();

    const [attempts, setAttempts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch student's performance
    useEffect(() => {

        const fetchPerformance = async () => {

            const token = localStorage.getItem('token');

            if (!token) {
                navigate('/login', { replace: true });
                return;
            }

            try {

                const response = await axios.get(
                    'http://localhost:5000/api/test-attempts/my-attempts',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setAttempts(response.data.attempts || []);

            } catch (err) {

                console.error('Performance error:', err);

                setError(
                    err.response?.data?.message ||
                    'Unable to load performance data.'
                );

            } finally {
                setLoading(false);
            }
        };

        fetchPerformance();

    }, [navigate]);

    // Statistics
    const totalAttempts = attempts.length;

    const averageScore = totalAttempts
        ? Math.round(
            attempts.reduce(
                (total, item) => total + item.percentage, 0
            ) / totalAttempts
        )
        : 0;

    const bestScore = totalAttempts
        ? Math.max(...attempts.map(item => item.percentage))
        : 0;

    const totalCorrect = attempts.reduce(
        (total, item) => total + item.correctAnswers, 0
    );

    const totalIncorrect = attempts.reduce(
        (total, item) => total + item.incorrectAnswers, 0
    );

    const totalUnanswered = attempts.reduce(
        (total, item) => total + item.unanswered, 0
    );

    // Group attempts by category
    const categoryPerformance = Object.values(
        attempts.reduce((groups, item) => {

            if (!groups[item.category]) {
                groups[item.category] = {
                    category: item.category,
                    attempts: 0,
                    totalPercentage: 0,
                    bestScore: 0
                };
            }

            groups[item.category].attempts += 1;

            groups[item.category].totalPercentage += item.percentage;

            groups[item.category].bestScore = Math.max(
                groups[item.category].bestScore,
                item.percentage
            );

            return groups;

        }, {})
    ).map(item => ({
        ...item,
        average: Math.round(
            item.totalPercentage / item.attempts
        )
    }));

    if (loading) {
    return (
        <div className="performance-page performance-loading">

            <div className="performance-loader">
                <div className="spinner-border"></div>
                <h5>Loading Your Performance</h5>
                <p>Please wait while we fetch your test results...</p>
            </div>

        </div>
    );
}

    return (

        <div className="performance-page">

            <div className="container py-5">

                {/* Heading */}
                <div className="performance-heading">

                    <div>
                        <span>STUDENT ANALYTICS</span>

                        <h1>My Performance</h1>

                        <p>
                            Track your aptitude test results
                            and monitor your learning progress.
                        </p>
                    </div>

                    <div className="performance-heading-icon">
                        <i className="bi bi-bar-chart-line-fill"></i>
                    </div>

                </div>

                {error && (
                    <div className="alert alert-danger mt-4">
                        {error}
                    </div>
                )}

                {/* Statistics */}
                <div className="row g-4 mt-3">

                    <div className="col-md-6 col-lg-3">
                        <div className="performance-stat-card">
                            <div className="performance-icon purple">
                                <i className="bi bi-clipboard-check"></i>
                            </div>
                            <h2>{totalAttempts}</h2>
                            <p>Total Attempts</p>
                        </div>
                    </div>

                    <div className="col-md-6 col-lg-3">
                        <div className="performance-stat-card">
                            <div className="performance-icon blue">
                                <i className="bi bi-bullseye"></i>
                            </div>
                            <h2>{averageScore}%</h2>
                            <p>Average Score</p>
                        </div>
                    </div>

                    <div className="col-md-6 col-lg-3">
                        <div className="performance-stat-card">
                            <div className="performance-icon green">
                                <i className="bi bi-trophy"></i>
                            </div>
                            <h2>{bestScore}%</h2>
                            <p>Best Score</p>
                        </div>
                    </div>

                    <div className="col-md-6 col-lg-3">
                        <div className="performance-stat-card">
                            <div className="performance-icon orange">
                                <i className="bi bi-check-circle"></i>
                            </div>
                            <h2>{totalCorrect}</h2>
                            <p>Correct Answers</p>
                        </div>
                    </div>

                </div>

                {/* Answer Summary */}
                <div className="performance-summary">

                    <h3>Answer Summary</h3>

                    <div className="row g-4 mt-2">

                        <div className="col-md-4">
                            <div className="answer-summary-box correct-box">
                                <h2>{totalCorrect}</h2>
                                <p>Correct Answers</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="answer-summary-box incorrect-box">
                                <h2>{totalIncorrect}</h2>
                                <p>Incorrect Answers</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="answer-summary-box unanswered-box">
                                <h2>{totalUnanswered}</h2>
                                <p>Unanswered Questions</p>
                            </div>
                        </div>

                    </div>

                </div>

                {/* Category-wise Performance */}
                <div className="performance-history">

                    <div className="performance-section-heading">
                        <h3>Category-wise Performance</h3>
                        <p>Your average score in each test category.</p>
                    </div>

                    {categoryPerformance.length === 0 ? (

                        <div className="performance-empty">
                            <i className="bi bi-bar-chart"></i>
                            <h5>No Performance Data</h5>
                            <p>
                                Complete your first aptitude test
                                to see your performance.
                            </p>

                            <button
                                onClick={() => navigate('/categories')}
                                className="performance-button"
                            >
                                Start New Test
                            </button>
                        </div>

                    ) : (

                        categoryPerformance.map((item, index) => (

                            <div
                                className="performance-category"
                                key={item.category}
                            >

                                <div className="performance-category-header">

                                    <div>
                                        <h5>{item.category}</h5>
                                        <small>
                                            {item.attempts} Attempt(s)
                                        </small>
                                    </div>

                                    <div className="performance-category-score">
                                        {item.average}%
                                    </div>

                                </div>

                                <div className="progress">
                                    <div
                                        className="progress-bar"
                                        role="progressbar"
                                        style={{
                                            width: `${item.average}%`
                                        }}
                                        aria-valuenow={item.average}
                                        aria-valuemin="0"
                                        aria-valuemax="100"
                                    ></div>
                                </div>

                                <p>
                                    Best Score: {item.bestScore}%
                                </p>

                            </div>

                        ))

                    )}

                </div>

                {/* Recent Performance History */}
                <div className="performance-history">

                    <div className="performance-section-heading">
                        <h3>Performance History</h3>
                        <p>Your previous test attempts.</p>
                    </div>

                    {attempts.length === 0 ? (

                        <div className="performance-empty">
                            No test attempts available.
                        </div>

                    ) : (

                        <div className="table-responsive">

                            <table className="table performance-table">

                                <thead>
                                    <tr>
                                        <th>Category</th>
                                        <th>Date</th>
                                        <th>Score</th>
                                        <th>Percentage</th>
                                        <th>Correct</th>
                                        <th>Incorrect</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {attempts.map(item => (

                                        <tr key={item._id}>

                                            <td>{item.category}</td>

                                            <td>
                                                {new Date(
                                                    item.createdAt
                                                ).toLocaleDateString('en-IN')}
                                            </td>

                                            <td>
                                                {item.score}/{item.totalQuestions}
                                            </td>

                                            <td>
                                                <strong>{item.percentage}%</strong>
                                            </td>

                                            <td className="text-success">
                                                {item.correctAnswers}
                                            </td>

                                            <td className="text-danger">
                                                {item.incorrectAnswers}
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

                {/* Back Button */}
                <button
                    className="performance-back-btn"
                    onClick={() => navigate('/dashboard')}
                >
                    <i className="bi bi-arrow-left"></i>
                    Back to Dashboard
                </button>

            </div>

        </div>
    );
};

export default Performance;
