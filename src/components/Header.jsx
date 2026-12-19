
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import logo from '../assets/aptitest_logo.png';
import './Header.css';

const Header = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const [user, setUser] = useState(null);

    const navigate = useNavigate();

    // Check logged-in user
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

    // Close mobile menu
    const closeMenu = () => {
        setMenuOpen(false);
    };

    // Logout
    const handleLogout = () => {

        localStorage.removeItem('token');
        localStorage.removeItem('user');

        setUser(null);
        closeMenu();

        window.dispatchEvent(new Event('authChange'));

        alert('You have logged out successfully!');

        navigate('/login');
    };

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

                            {/* Home */}
                            <li className="nav-item">
                                <NavLink
                                    to="/"
                                    end
                                    className={({ isActive }) =>
                                        `nav-link ${isActive ? 'active' : ''}`
                                    }
                                    onClick={closeMenu}
                                >
                                    Home
                                </NavLink>
                            </li>

                            {/* Dashboard */}
                            <li className="nav-item">
                                <NavLink
                                    to="/dashboard"
                                    className={({ isActive }) =>
                                        `nav-link ${isActive ? 'active' : ''}`
                                    }
                                    onClick={closeMenu}
                                >
                                    Dashboard
                                </NavLink>
                            </li>

                            {/* Categories */}
                            <li className="nav-item">
                                <NavLink
                                    to="/categories"
                                    className={({ isActive }) =>
                                        `nav-link ${isActive ? 'active' : ''}`
                                    }
                                    onClick={closeMenu}
                                >
                                    Categories
                                </NavLink>
                            </li>

                            {/* About Us */}
                            <li className="nav-item">
                                <a
                                    href="/#about"
                                    className="nav-link"
                                    onClick={closeMenu}
                                >
                                    About Us
                                </a>
                            </li>

                            {/* Contact */}
                            <li className="nav-item">
                                <a
                                    href="/#contact"
                                    className="nav-link"
                                    onClick={closeMenu}
                                >
                                    Contact
                                </a>
                            </li>

                        </ul>

                        {/* Header Buttons */}
                        <div className="apti-header-buttons">

                            {user ? (

                                <>
                                    {/* Logged-in User */}
                                    <Link
                                        to="/profile"
                                        className="apti-login-btn"
                                        onClick={closeMenu}
                                    >
                                        <i className="bi bi-person-circle me-2"></i>
                                        {user.name}
                                    </Link>

                                    {/* Logout */}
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
                                    {/* Login */}
                                    <Link
                                        to="/login"
                                        className="apti-login-btn"
                                        onClick={closeMenu}
                                    >
                                        Login
                                    </Link>

                                    {/* Get Started */}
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
