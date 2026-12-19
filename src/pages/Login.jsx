
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';

const Login = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle login
    const handleLogin = async (e) => {
        e.preventDefault();

        setError('');

        try {
            setLoading(true);

            const response = await axios.post(
                'http://localhost:5000/api/auth/login',
                {
                    email: formData.email,
                    password: formData.password
                }
            );

            if (response.data.success) {

                // Store token
                localStorage.setItem(
                    'token',
                    response.data.token
                );

                // Store user details
                localStorage.setItem(
                    'user',
                    JSON.stringify(response.data.user)
                );

                // Update Header
                window.dispatchEvent(
                    new Event('authChange')
                );

                alert('Login successful! Welcome to AptiTest.');

                // Redirect to Dashboard
                navigate('/dashboard');
            }

        } catch (error) {

            setError(
                error.response?.data?.message ||
                'Login failed. Please try again.'
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-container">

                {/* Left Information Section */}
                <div className="auth-info">

                    <div className="auth-decoration auth-decoration-one"></div>
                    <div className="auth-decoration auth-decoration-two"></div>

                    <div className="auth-info-content">

                        <span className="auth-small-badge">
                            ONLINE APTITUDE ASSESSMENT
                        </span>

                        <h1>
                            Welcome Back to
                            <span> AptiTest!</span>
                        </h1>

                        <p>
                            Continue your learning journey and improve
                            your aptitude skills with our online
                            assessment platform.
                        </p>

                        <div className="auth-feature">
                            <i className="bi bi-check-circle-fill"></i>
                            <span>Practice different aptitude categories</span>
                        </div>

                        <div className="auth-feature">
                            <i className="bi bi-check-circle-fill"></i>
                            <span>Track your test performance</span>
                        </div>

                        <div className="auth-feature">
                            <i className="bi bi-check-circle-fill"></i>
                            <span>Improve your problem-solving skills</span>
                        </div>

                    </div>
                </div>

                {/* Right Login Form Section */}
                <div className="auth-form-section">

                    <div className="auth-form-box">

                        <div className="auth-form-icon">
                            <i className="bi bi-person-fill"></i>
                        </div>

                        <h2>Welcome Back!</h2>

                        <p className="auth-subtitle">
                            Login to continue your AptiTest journey.
                        </p>

                        <form onSubmit={handleLogin}>

                            {/* Error Message */}
                            {error && (
                                <div className="auth-error-message">
                                    {error}
                                </div>
                            )}

                            {/* Email */}
                            <div className="auth-input-group">

                                <label htmlFor="email">
                                    Email Address
                                </label>

                                <div className="auth-input-wrapper">

                                    <i className="bi bi-envelope"></i>

                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>
                            </div>

                            {/* Password */}
                            <div className="auth-input-group">

                                <label htmlFor="password">
                                    Password
                                </label>

                                <div className="auth-input-wrapper">

                                    <i className="bi bi-lock"></i>

                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>
                            </div>

                            {/* Remember Me */}
                            <div className="auth-options">

                                <label className="auth-remember">
                                    <input type="checkbox" />
                                    Remember me
                                </label>

                                <Link to="/login">
                                    Forgot Password?
                                </Link>

                            </div>

                            {/* Login Button */}
                            <button
                                type="submit"
                                className="auth-submit-btn"
                                disabled={loading}
                            >
                                <span>
                                    {loading ? 'Logging in...' : 'Login to Account'}
                                </span>

                                <i className="bi bi-arrow-right"></i>
                            </button>

                        </form>

                        {/* Register Link */}
                        <div className="auth-switch">

                            Don't have an account?{' '}

                            <Link to="/register">
                                Register Now
                            </Link>

                        </div>

                        {/* Back to Home */}
                        <div className="auth-back-home">

                            <Link to="/">
                                <i className="bi bi-arrow-left"></i>
                                Back to Home
                            </Link>

                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default Login;
