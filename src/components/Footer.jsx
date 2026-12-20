
import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/aptitest_logo.png';
import './Footer.css';

const Footer = () => {

    const scrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <footer className="apti-footer">

            <div className="container">

                <div className="row g-4 footer-content">

                    {/* About */}
                    <div className="col-lg-4 col-md-6">

                        <Link to="/" className="footer-brand">
                            <img src={logo} alt="AptiTest Logo" />
                            <span>
                                Apti<span>Test</span>
                            </span>
                        </Link>

                        <p className="footer-about">
                            Practice smarter, improve your aptitude skills
                            and prepare for your next opportunity.
                            Your success journey starts with AptiTest.
                        </p>

                        <div className="footer-social">
                            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
                                <i className="bi bi-facebook"></i>
                            </a>

                            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                                <i className="bi bi-instagram"></i>
                            </a>

                            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                                <i className="bi bi-linkedin"></i>
                            </a>

                            <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
                                <i className="bi bi-github"></i>
                            </a>
                        </div>

                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-2 col-md-6">

                        <h5>Quick Links</h5>

                        <ul className="footer-list">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/categories">Categories</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>

                    </div>

                    {/* Categories */}
                    <div className="col-lg-3 col-md-6">

                        <h5>Our Categories</h5>

                        <ul className="footer-list">
                            <li><Link to="/categories">Quantitative Aptitude</Link></li>
                            <li><Link to="/categories">Logical Reasoning</Link></li>
                            <li><Link to="/categories">Verbal Ability</Link></li>
                            <li><Link to="/categories">Data Interpretation</Link></li>
                            <li><Link to="/categories">Technical MCQs</Link></li>
                            <li><Link to="/categories">Programming</Link></li>
                        </ul>

                    </div>

                    {/* Contact */}
                    <div className="col-lg-3 col-md-6">

                        <h5>Get In Touch</h5>

                        <div className="footer-contact-item">
                            <i className="bi bi-envelope-fill"></i>
                            <span>support@aptitest.com</span>
                        </div>

                        <div className="footer-contact-item">
                            <i className="bi bi-globe"></i>
                            <span>Online Aptitude Platform</span>
                        </div>

                        <Link to="/contact" className="footer-contact-link">
                            Contact Support
                            <i className="bi bi-arrow-right"></i>
                        </Link>

                        <button
                            className="back-top-btn"
                            onClick={scrollTop}
                        >
                            Back to Top
                            <i className="bi bi-arrow-up"></i>
                        </button>

                    </div>

                </div>

                {/* Bottom Section */}
                <div className="footer-bottom">

                    <p>
                        © 2026 AptiTest. All Rights Reserved.
                    </p>

                    <p>
                        Made with <i className="bi bi-heart-fill"></i> for learners.
                    </p>

                </div>

            </div>

        </footer>
    );
};

export default Footer;
