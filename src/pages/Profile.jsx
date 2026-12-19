
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Profile = () => {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {

        const fetchProfile = async () => {

            const token = localStorage.getItem('token');

            if (!token) {
                navigate('/login');
                return;
            }

            try {
                const response = await axios.get(
                    'http://localhost:5000/api/auth/profile',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setUser(response.data.user);

                // Update stored user details
                localStorage.setItem(
                    'user',
                    JSON.stringify(response.data.user)
                );

            } catch (err) {

                localStorage.removeItem('token');
                localStorage.removeItem('user');

                setError('Your session has expired. Please login again.');

            } finally {
                setLoading(false);
            }
        };

        fetchProfile();

    }, [navigate]);

    const handleLogout = () => {

        localStorage.removeItem('token');
        localStorage.removeItem('user');

        alert('You have logged out successfully!');

        navigate('/login');
    };

    if (loading) {
        return (
            <div className="container text-center py-5">
                <h4>Loading Profile...</h4>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container text-center py-5">
                <h4 className="text-danger">{error}</h4>
                <Link to="/login" className="btn btn-primary mt-3">
                    Login Again
                </Link>
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-md-7 col-lg-6">

                    <div className="card border-0 shadow-lg rounded-4">

                        <div className="card-body text-center p-5">

                            <div
                                className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                                style={{
                                    width: '100px',
                                    height: '100px',
                                    background: '#eee7ff',
                                    color: '#6c3bef',
                                    fontSize: '45px'
                                }}
                            >
                                <i className="bi bi-person-fill"></i>
                            </div>

                            <h3 className="fw-bold">
                                {user.name}
                            </h3>

                            <p className="text-muted">
                                AptiTest Student
                            </p>

                            <hr />

                            <div className="text-start">

                                <h5 className="fw-bold mb-4">
                                    My Profile Details
                                </h5>

                                <p>
                                    <strong>
                                        <i className="bi bi-person me-2"></i>
                                        Full Name:
                                    </strong>
                                    <br />
                                    {user.name}
                                </p>

                                <p>
                                    <strong>
                                        <i className="bi bi-envelope me-2"></i>
                                        Email Address:
                                    </strong>
                                    <br />
                                    {user.email}
                                </p>

                                <p>
                                    <strong>
                                        <i className="bi bi-shield-check me-2"></i>
                                        Account Role:
                                    </strong>
                                    <br />
                                    {user.role}
                                </p>

                            </div>

                            <hr />

                            <button
                                className="btn btn-danger w-100 py-2"
                                onClick={handleLogout}
                            >
                                <i className="bi bi-box-arrow-right me-2"></i>
                                Logout
                            </button>

                            <Link
                                to="/"
                                className="btn btn-outline-primary w-100 mt-3"
                            >
                                Back to Home
                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Profile;
