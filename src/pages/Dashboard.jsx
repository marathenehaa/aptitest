
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {

    const navigate = useNavigate();

    // Load saved user
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('user'));
        } catch {
            return null;
        }
    });

    // Dashboard states
    const [attempts, setAttempts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch user profile and test attempts
    useEffect(() => {

        const token = localStorage.getItem('token');

        if (!token) {
            navigate('/login', { replace: true });
            return;
        }

        let isMounted = true;

        const loadDashboard = async () => {

            try {

                // Get student profile
                const profileResponse = await axios.get(
                    'http://localhost:5000/api/auth/profile',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (!isMounted) return;

                const updatedUser = profileResponse.data.user;

                setUser(updatedUser);

                localStorage.setItem(
                    'user',
                    JSON.stringify(updatedUser)
                );

                window.dispatchEvent(new Event('authChange'));

                // Get student's test attempts
                const attemptsResponse = await axios.get(
                    'http://localhost:5000/api/test-attempts/my-attempts',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (!isMounted) return;

                setAttempts(
                    attemptsResponse.data.attempts || []
                );

            } catch (err) {

                console.error('Dashboard error:', err);

                if (!isMounted) return;

                if (err.response?.status === 401) {

                    localStorage.removeItem('token');
                    localStorage.removeItem('user');

                    window.dispatchEvent(new Event('authChange'));

                    navigate('/login', { replace: true });

                } else {

                    setError(
                        err.response?.data?.message ||
                        'Unable to load dashboard data.'
                    );

                }

            } finally {

                if (isMounted) {
                    setLoading(false);
                }

            }

        };

        loadDashboard();

        return () => {
            isMounted = false;
        };

    }, [navigate]);

    // Calculate dashboard statistics
    const totalAttempts = attempts.length;

    const completedTests = attempts.filter(
        item => item.status === 'Completed'
    ).length;

    const averageScore = totalAttempts
        ? Math.round(
            attempts.reduce(
                (total, item) => total + Number(item.percentage || 0),
                0
            ) / totalAttempts
        )
        : 0;

    // Pending tests are not implemented yet
    const pendingTests = 0;

    // Show latest attempts first
    const recentAttempts = [...attempts]
        .sort(
            (a, b) =>
                new Date(b.createdAt) - new Date(a.createdAt)
        )
        .slice(0, 5);

    if (!user && loading) {
        return (
            <div className="dashboard-page text-center py-5">
                <div className="spinner-border text-primary"></div>
                <p className="mt-3">Loading dashboard...</p>
            </div>
        );
    }

    if (!user) return null;

    return (

        <div className="dashboard-page">

            <div className="container py-5">

                {/* Welcome Section */}
                <div className="dashboard-welcome">

                    <div>

                        <span className="dashboard-badge">
                            STUDENT DASHBOARD
                        </span>

                        <h1>
                            Welcome back, {user.name}! 👋
                        </h1>

                        <p>
                            Continue your aptitude preparation
                            and achieve your career goals.
                        </p>

                    </div>

                    <div className="dashboard-welcome-icon">
                        <i className="bi bi-mortarboard-fill"></i>
                    </div>

                </div>

                {/* Loading */}
                {loading && (
                    <div className="dashboard-sync mt-3">
                        <span className="spinner-border spinner-border-sm"></span>
                        <span>Updating your dashboard...</span>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="alert alert-danger mt-3">
                        {error}
                    </div>
                )}

                {/* Statistics */}
                <div className="row g-4 mt-3">

                    <div className="col-md-6 col-lg-3">

                        <div className="dashboard-stat-card">

                            <div className="stat-icon purple">
                                <i className="bi bi-clipboard-check"></i>
                            </div>

                            <h2>{totalAttempts}</h2>

                            <p>Tests Attempted</p>

                        </div>

                    </div>

                    <div className="col-md-6 col-lg-3">

                        <div className="dashboard-stat-card">

                            <div className="stat-icon blue">
                                <i className="bi bi-bullseye"></i>
                            </div>

                            <h2>{averageScore}%</h2>

                            <p>Average Score</p>

                        </div>

                    </div>

                    <div className="col-md-6 col-lg-3">

                        <div className="dashboard-stat-card">

                            <div className="stat-icon green">
                                <i className="bi bi-check-circle"></i>
                            </div>

                            <h2>{completedTests}</h2>

                            <p>Completed Tests</p>

                        </div>

                    </div>

                    <div className="col-md-6 col-lg-3">

                        <div className="dashboard-stat-card">

                            <div className="stat-icon orange">
                                <i className="bi bi-clock-history"></i>
                            </div>

                            <h2>{pendingTests}</h2>

                            <p>Pending Tests</p>

                        </div>

                    </div>

                </div>

                {/* Quick Actions */}
                <div className="dashboard-section">

                    <div className="dashboard-section-heading">

                        <h3>Quick Actions</h3>

                        <p>Manage your aptitude preparation.</p>

                    </div>

                    <div className="row g-4">

                        {/* Start New Test */}
                        <div className="col-md-6 col-lg-4">

                            <Link
                                to="/categories"
                                className="dashboard-action-card"
                            >

                                <div className="action-icon">
                                    <i className="bi bi-pencil-square"></i>
                                </div>

                                <h5>Start New Test</h5>

                                <p>
                                    Practice aptitude questions
                                    from different categories.
                                </p>

                                <span>
                                    Start Practicing
                                    <i className="bi bi-arrow-right"></i>
                                </span>

                            </Link>

                        </div>

                        {/* My Profile */}
                        <div className="col-md-6 col-lg-4">

                            <Link
                                to="/profile"
                                className="dashboard-action-card"
                            >

                                <div className="action-icon">
                                    <i className="bi bi-person-circle"></i>
                                </div>

                                <h5>My Profile</h5>

                                <p>
                                    View your personal information
                                    and account details.
                                </p>

                                <span>
                                    View Profile
                                    <i className="bi bi-arrow-right"></i>
                                </span>

                            </Link>

                        </div>

                        {/* My Performance */}
                        <div className="col-md-6 col-lg-4">

                            <Link
                                to="/performance"
                                className="dashboard-action-card"
                            >

                                <div className="action-icon">
                                    <i className="bi bi-bar-chart-line"></i>
                                </div>

                                <h5>My Performance</h5>

                                <p>
                                    Track your test scores and
                                    learning progress.
                                </p>

                                <span>
                                    View Performance
                                    <i className="bi bi-arrow-right"></i>
                                </span>

                            </Link>

                        </div>

                    </div>

                </div>

                {/* Recent Test History */}
                <div className="dashboard-history">

                    <div className="dashboard-section-heading">

                        <h3>Recent Test History</h3>

                        <p>
                            Your recently attempted aptitude tests.
                        </p>

                    </div>

                    {loading ? (

                        <div className="dashboard-empty">
                            <div className="spinner-border text-primary"></div>
                            <p className="mt-3">Loading test history...</p>
                        </div>

                    ) : attempts.length === 0 ? (

                        <div className="dashboard-empty">

                            <i className="bi bi-clipboard-data"></i>

                            <h5>No Tests Attempted Yet</h5>

                            <p>
                                You haven't attempted any tests.
                                Start your first aptitude test today!
                            </p>

                            <Link
                                to="/categories"
                                className="dashboard-start-btn"
                            >
                                Explore Test Categories
                                <i className="bi bi-arrow-right"></i>
                            </Link>

                        </div>

                    ) : (

                        <div className="table-responsive dashboard-attempt-table">

                            <table className="table align-middle">

                                <thead>

                                    <tr>
                                        <th>Test Category</th>
                                        <th>Date</th>
                                        <th>Score</th>
                                        <th>Percentage</th>
                                        <th>Correct</th>
                                        <th>Incorrect</th>
                                        <th>Unanswered</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {recentAttempts.map((attempt) => (

                                        <tr key={attempt._id}>

                                            <td>
                                                <strong>
                                                    {attempt.category}
                                                </strong>
                                            </td>

                                            <td>
                                                {attempt.createdAt
                                                    ? new Date(
                                                        attempt.createdAt
                                                    ).toLocaleDateString('en-IN')
                                                    : '-'}
                                            </td>

                                            <td>
                                                {attempt.score}/
                                                {attempt.totalQuestions}
                                            </td>

                                            <td>
                                                <strong>
                                                    {attempt.percentage}%
                                                </strong>
                                            </td>

                                            <td className="text-success">
                                                {attempt.correctAnswers}
                                            </td>

                                            <td className="text-danger">
                                                {attempt.incorrectAnswers}
                                            </td>

                                            <td>
                                                {attempt.unanswered}
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                    {/* View All Performance */}
                    {attempts.length > 0 && (
                        <div className="text-end mt-3">
                            <Link
                                to="/performance"
                                className="dashboard-start-btn"
                            >
                                View All Performance
                                <i className="bi bi-arrow-right"></i>
                            </Link>
                        </div>
                    )}

                </div>

            </div>

        </div>
    );
};

export default Dashboard;
