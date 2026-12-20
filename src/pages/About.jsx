
import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-page">

            <section className="about-hero text-center">
                <span className="about-tag">ABOUT APTITEST</span>
                <h1>Empowering Your <span>Future</span></h1>
                <p>
                    Build your confidence, improve your skills and
                    prepare yourself for a successful career with AptiTest.
                </p>
            </section>

            <section className="about-intro container">
                <div className="row align-items-center g-5">
                    <div className="col-lg-6">
                        <div className="about-image">
                            <i className="bi bi-mortarboard-fill"></i>
                            <h3>Learn. Practice. Succeed.</h3>
                            <p>Your journey towards success starts here.</p>
                        </div>
                    </div>

                    <div className="col-lg-6">
                        <span className="section-label">WHO WE ARE</span>
                        <h2>Welcome to AptiTest</h2>
                        <p>
                            AptiTest is an online aptitude assessment platform
                            designed to help students evaluate and improve
                            their problem-solving and technical skills.
                        </p>
                        <p>
                            Practice Quantitative Aptitude, Logical Reasoning,
                            Verbal Ability, Data Interpretation, Technical MCQs
                            and Programming.
                        </p>
                    </div>
                </div>
            </section>

            <section className="mission-section">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-md-6">
                            <div className="mission-card">
                                <i className="bi bi-bullseye"></i>
                                <h3>Our Mission</h3>
                                <p>
                                    To provide students with an accessible
                                    platform to practice, assess their knowledge
                                    and improve their aptitude skills.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="mission-card">
                                <i className="bi bi-eye"></i>
                                <h3>Our Vision</h3>
                                <p>
                                    To help students become confident, skilled
                                    and career-ready through effective
                                    online assessments.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="why-section container">
                <div className="text-center mb-5">
                    <span className="section-label">OUR FEATURES</span>
                    <h2>Why Choose AptiTest?</h2>
                    <p>Everything you need to improve your assessment skills.</p>
                </div>

                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="feature-card">
                            <i className="bi bi-journal-check"></i>
                            <h4>Practice Tests</h4>
                            <p>Practice aptitude and technical questions.</p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="feature-card">
                            <i className="bi bi-stopwatch"></i>
                            <h4>Timed Assessments</h4>
                            <p>Improve your speed and accuracy with timed tests.</p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="feature-card">
                            <i className="bi bi-graph-up-arrow"></i>
                            <h4>Performance Tracking</h4>
                            <p>Track your results and monitor your progress.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-cta text-center">
                <div className="container">
                    <h2>Ready to Test Your Skills?</h2>
                    <p>Take the next step towards your career success.</p>
                    <a href="/#/categories" className="btn about-btn">
                        Explore Categories
                        <i className="bi bi-arrow-right ms-2"></i>
                    </a>
                </div>
            </section>

        </div>
    );
};

export default About;
