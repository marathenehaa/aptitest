
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import logo from '../assets/aptitest_logo.png';
import './Header.css';

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [user, setUser] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const checkUser = () => {
            const storedUser = localStorage.getItem('user');

            if (storedUser) {
                try {
                    setUser(JSON.parse(storedUser));
                } catch (error) {
                    localStorage.removeItem('user');
                    setUser(null);
                }
            } else {
                setUser(null);
            }
        };

        checkUser();

        window.addEventListener('storage', checkUser);
        window.addEventListener('authChange', checkUser);

        return () => {
            window.removeEventListener('storage', checkUser);
            window.removeEventListener('authChange', checkUser);
        };
    }, []);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        setUser(null);
        closeMenu();

        window.dispatchEvent(new Event('authChange'));

        alert('You have logged out successfully!');
        navigate('/login');
    };

    const navClass = ({ isActive }) =>
        `nav-link ${isActive ? 'active' : ''}`;

    return (
        <header className="apti-header">

            <nav className="navbar navbar-expand-lg">
                <div className="container">

                    {/* Logo */}
                    <Link
                        to="/"
                        className="navbar-brand apti-brand"
                        onClick={closeMenu}
                    >
                        <img src={logo} alt="AptiTest Logo" />

                        <span>
                            Apti<span className="brand-purple">Test</span>
                        </span>
                    </Link>

                    {/* Mobile Toggle */}
                    <button
                        className="navbar-toggler apti-toggler"
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation"
                        aria-expanded={menuOpen}
                    >
                        <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
                    </button>

                    {/* Navigation */}
                    <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>

                        <ul className="navbar-nav mx-auto apti-nav">

                            <li className="nav-item">
                                <NavLink
                                    to="/"
                                    end
                                    className={navClass}
                                    onClick={closeMenu}
                                >
                                    Home
                                </NavLink>
                            </li>

                             <li className="nav-item">
                                <NavLink
                                    to="/about"
                                    className={navClass}
                                    onClick={closeMenu}
                                >
                                    About Us
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink
                                    to="/dashboard"
                                    className={navClass}
                                    onClick={closeMenu}
                                >
                                    Dashboard
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink
                                    to="/categories"
                                    className={navClass}
                                    onClick={closeMenu}
                                >
                                    Categories
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink
                                    to="/contact"
                                    className={navClass}
                                    onClick={closeMenu}
                                >
                                    Contact
                                </NavLink>
                            </li>

                        </ul>

                        {/* Header Buttons */}
                        <div className="apti-header-buttons">

                            {user ? (
                                <>
                                    <Link
                                        to="/profile"
                                        className="apti-login-btn"
                                        onClick={closeMenu}
                                    >
                                        <i className="bi bi-person-circle me-2"></i>
                                        {user.name}
                                    </Link>

                                    <button
                                        type="button"
                                        className="apti-register-btn"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                        <i className="bi bi-box-arrow-right ms-2"></i>
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        className="apti-login-btn"
                                        onClick={closeMenu}
                                    >
                                        Login
                                    </Link>

                                    <Link
                                        to="/register"
                                        className="apti-register-btn"
                                        onClick={closeMenu}
                                    >
                                        Get Started
                                        <i className="bi bi-arrow-up-right"></i>
                                    </Link>
                                </>
                            )}

                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;
