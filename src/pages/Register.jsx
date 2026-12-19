
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';

const Register = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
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

    // Registration API
    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match!');
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                'http://localhost:5000/api/auth/register',
                {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password
                }
            );

            if (response.data.success) {
                alert('Registration successful! Please login.');

                navigate('/login');
            }

        } catch (error) {

            setError(
                error.response?.data?.message ||
                'Registration failed. Please try again.'
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-container">

                {/* Left Side */}
                <div className="auth-info register-info">

                    <div className="auth-info-content">

                        <span className="auth-small-badge">
                            <i className="bi bi-rocket-takeoff"></i>
                            START YOUR JOURNEY
                        </span>

                        <h1>
                            Learn Today.
                            <span> Achieve Tomorrow.</span>
                        </h1>

                        <p>
                            Create your AptiTest account and take
                            the first step towards improving your
                            aptitude and interview preparation.
                        </p>

                        <div className="auth-feature">
                            <i className="bi bi-check-circle-fill"></i>
                            Access multiple test categories
                        </div>

                        <div className="auth-feature">
                            <i className="bi bi-check-circle-fill"></i>
                            Get instant test results
                        </div>

                        <div className="auth-feature">
                            <i className="bi bi-check-circle-fill"></i>
                            Monitor your learning progress
                        </div>

                    </div>

                    <div className="auth-decoration auth-decoration-one"></div>
                    <div className="auth-decoration auth-decoration-two"></div>

                </div>

                {/* Right Side */}
                <div className="auth-form-section">

                    <div className="auth-form-box register-form-box">

                        <div className="auth-form-icon">
                            <i className="bi bi-person-plus"></i>
                        </div>

                        <h2>Create Account</h2>

                        <p className="auth-subtitle">
                            Join AptiTest and start your preparation.
                        </p>

                        <form onSubmit={handleRegister}>

                            {error && (
                                <div className="auth-error-message">
                                    {error}
                                </div>
                            )}

                            {/* Full Name */}
                            <div className="auth-input-group">
                                <label>Full Name</label>

                                <div className="auth-input-wrapper">
                                    <i className="bi bi-person"></i>

                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="auth-input-group">
                                <label>Email Address</label>

                                <div className="auth-input-wrapper">
                                    <i className="bi bi-envelope"></i>

                                    <input
                                        type="email"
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
                                <label>Password</label>

                                <div className="auth-input-wrapper">
                                    <i className="bi bi-lock"></i>

                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="Create a password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        minLength="6"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Confirm Password */}
                            <div className="auth-input-group">
                                <label>Confirm Password</label>

                                <div className="auth-input-wrapper">
                                    <i className="bi bi-shield-lock"></i>

                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        placeholder="Confirm your password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        minLength="6"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Terms */}
                            <label className="auth-terms">
                                <input type="checkbox" required />

                                <span>
                                    I agree to the Terms and Conditions.
                                </span>
                            </label>

                            {/* Button */}
                            <button
                                type="submit"
                                className="auth-submit-btn"
                                disabled={loading}
                            >
                                {loading ? 'Creating Account...' : 'Create My Account'}

                                <i className="bi bi-arrow-right"></i>
                            </button>

                        </form>

                        <div className="auth-switch">
                            Already have an account?
                            <Link to="/login"> Login</Link>
                        </div>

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

export default Register;
