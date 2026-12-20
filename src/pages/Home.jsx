
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const categories = [
    {
        icon: 'bi-calculator',
        title: 'Quantitative Aptitude',
        description: 'Improve your mathematical and numerical problem-solving skills.',
        topics: 'Numbers, Percentage, Profit & Loss'
    },
    {
        icon: 'bi-lightbulb',
        title: 'Logical Reasoning',
        description: 'Develop logical thinking and analytical problem-solving abilities.',
        topics: 'Puzzles, Series, Coding-Decoding'
    },
    {
        icon: 'bi-chat-square-text',
        title: 'Verbal Ability',
        description: 'Strengthen your English grammar and communication skills.',
        topics: 'Grammar, Vocabulary, Comprehension'
    },
    {
        icon: 'bi-bar-chart-line',
        title: 'Data Interpretation',
        description: 'Learn to analyze information through charts and tables.',
        topics: 'Graphs, Tables, Data Analysis'
    },
    {
        icon: 'bi-code-slash',
        title: 'Technical MCQs',
        description: 'Test your knowledge of computer science and IT concepts.',
        topics: 'DBMS, Java, Networks, OS'
    },
    {
        icon: 'bi-laptop',
        title: 'Programming',
        description: 'Practice programming concepts and logical coding questions.',
        topics: 'C, Java, Python, JavaScript'
    }
];

const Home = () => {

    return (
        <main className="apti-home">

            {/* HERO SECTION */}
            <section className="apti-hero">

                <div className="hero-orb hero-orb-one"></div>
                <div className="hero-orb hero-orb-two"></div>

                <div className="container">
                    <div className="row align-items-center">

                        {/* LEFT CONTENT */}
                        <div className="col-lg-6 hero-content">

                            <div className="hero-badge">
                                <span className="badge-dot"></span>
                                YOUR JOURNEY TO SUCCESS STARTS HERE
                            </div>

                            <h1 className="hero-title">
                                Think Smarter.
                                <br />
                                <span>Practice Better.</span>
                                <br />
                                Achieve More.
                            </h1>

                            <p className="hero-description">
                                Challenge your knowledge, sharpen your
                                aptitude skills and prepare yourself for
                                exciting career opportunities with AptiTest.
                            </p>

                            <div className="hero-buttons">

                                <Link to="/categories" className="hero-primary-btn">
                                    Start Practicing
                                    <i className="bi bi-arrow-up-right"></i>
                                </Link>

                                <a href="#categories" className="hero-secondary-btn">
                                    Explore Categories
                                    <i className="bi bi-arrow-down-right"></i>
                                </a>

                            </div>

                            <div className="hero-trust">

                                <div className="trust-icon">
                                    <i className="bi bi-patch-check-fill"></i>
                                </div>

                                <div>
                                    <strong>Learn at your own pace</strong>
                                    <p>Practice. Improve. Repeat.</p>
                                </div>

                            </div>

                        </div>

                        {/* RIGHT VISUAL */}
                        <div className="col-lg-6 hero-visual">

                            <div className="visual-circle"></div>

                            {/* Main Quiz Card */}
                            <div className="main-quiz-card">

                                <div className="quiz-card-header">
                                    <div>
                                        <span className="quiz-small-label">
                                            DAILY CHALLENGE
                                        </span>
                                        <h5>Quick Brain Test</h5>
                                    </div>

                                    <span className="quiz-icon">
                                        <i className="bi bi-lightning-charge-fill"></i>
                                    </span>
                                </div>

                                <div className="quiz-progress">
                                    <span>Question 03 of 10</span>
                                    <span>30%</span>
                                </div>

                                <div className="progress quiz-progress-bar">
                                    <div
                                        className="progress-bar"
                                        style={{ width: '30%' }}
                                    ></div>
                                </div>

                                <h6 className="sample-question">
                                    What is 25% of 240?
                                </h6>

                                <div className="quiz-options">

                                    <div className="quiz-option">
                                        <span>A</span>
                                        40
                                    </div>

                                    <div className="quiz-option correct-option">
                                        <span>B</span>
                                        60
                                        <i className="bi bi-check-circle-fill"></i>
                                    </div>

                                    <div className="quiz-option">
                                        <span>C</span>
                                        80
                                    </div>

                                </div>

                                <div className="quiz-card-footer">
                                    <i className="bi bi-clock"></i>
                                    Practice makes progress
                                </div>

                            </div>

                            {/* Floating Score Card */}
                            <div className="floating-score-card">

                                <div className="floating-icon">
                                    <i className="bi bi-trophy-fill"></i>
                                </div>

                                <div>
                                    <span>Great Progress!</span>
                                    <h4>85%</h4>
                                    <small>Sample score</small>
                                </div>

                            </div>

                            {/* Floating Category Card */}
                            <div className="floating-category-card">
                                <div className="category-floating-icon">
                                    <i className="bi bi-brain"></i>
                                </div>

                                <div>
                                    <strong>Logical Reasoning</strong>
                                    <span>Challenge your mind</span>
                                </div>
                            </div>

                            {/* Decorative dots */}
                            <div className="hero-decoration decoration-one">✦</div>
                            <div className="hero-decoration decoration-two">✧</div>

                        </div>

                    </div>

                    {/* HERO STATS */}
                    <div className="hero-stats">

                        <div className="hero-stat-item">
                            <i className="bi bi-journal-text"></i>
                            <div>
                                <h4>Practice Tests</h4>
                                <span>Learn through practice</span>
                            </div>
                        </div>

                        <div className="hero-stat-item">
                            <i className="bi bi-stopwatch"></i>
                            <div>
                                <h4>Timed Challenges</h4>
                                <span>Improve your speed</span>
                            </div>
                        </div>

                        <div className="hero-stat-item">
                            <i className="bi bi-graph-up-arrow"></i>
                            <div>
                                <h4>Track Progress</h4>
                                <span>Understand your growth</span>
                            </div>
                        </div>

                    </div>

                </div>
            </section>


            {/* CATEGORIES SECTION */}
            <section className="categories-section" id="categories">

                <div className="container">

                    <div className="section-heading">

                        <span className="section-label">
                            EXPLORE AND LEARN
                        </span>

                        <h2>
                            Find Your Area of <span>Strength</span>
                        </h2>

                        <p>
                            Choose your favourite subject and start
                            improving your knowledge with practice.
                        </p>

                    </div>

                    <div className="row g-4">

                        {categories.map((category, index) => (

                            <div className="col-lg-4 col-md-6" key={category.title}>

                                <div className="aptitude-card" style={{ animationDelay: `${index * 0.1}s` }}>

                                    <div className="aptitude-icon">
                                        <i className={`bi ${category.icon}`}></i>
                                    </div>

                                    <h5>{category.title}</h5>

                                    <p>{category.description}</p>

                                    <div className="topic-label">
                                        {category.topics}
                                    </div>

                                    <Link to="/categories" className="category-link">
                                        Explore Topic
                                        <i className="bi bi-arrow-right"></i>
                                    </Link>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* WHY CHOOSE SECTION */}
            <section className="why-section" id="about">

                <div className="container">

                    <div className="row align-items-center g-5">

                        <div className="col-lg-5">

                            <span className="section-label">
                                WHY APTITEST?
                            </span>

                            <h2 className="why-heading">
                                Turn Your Practice Into
                                <span> Progress.</span>
                            </h2>

                            <p className="why-description">
                                Preparing for aptitude examinations
                                becomes easier when you have the right
                                platform to practice and evaluate yourself.
                            </p>

                            <Link to="/categories" className="why-button">
                                Join AptiTest
                                <i className="bi bi-arrow-right"></i>
                            </Link>

                        </div>

                        <div className="col-lg-7">

                            <div className="row g-3">

                                <div className="col-md-6">
                                    <div className="why-card">
                                        <div className="why-icon">
                                            <i className="bi bi-stopwatch"></i>
                                        </div>
                                        <h5>Timed Assessments</h5>
                                        <p>Experience timed tests and improve your time management.</p>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="why-card">
                                        <div className="why-icon">
                                            <i className="bi bi-clipboard-data"></i>
                                        </div>
                                        <h5>Instant Results</h5>
                                        <p>View your test scores and understand your performance.</p>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="why-card">
                                        <div className="why-icon">
                                            <i className="bi bi-book"></i>
                                        </div>
                                        <h5>Multiple Subjects</h5>
                                        <p>Practice quantitative, verbal and technical questions.</p>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="why-card">
                                        <div className="why-icon">
                                            <i className="bi bi-graph-up"></i>
                                        </div>
                                        <h5>Track Improvement</h5>
                                        <p>Review previous attempts and monitor your progress.</p>
                                    </div>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* HOW IT WORKS */}
            <section className="steps-section">

                <div className="container">

                    <div className="section-heading">

                        <span className="section-label">
                            SIMPLE AND EASY
                        </span>

                        <h2>How Does It <span>Work?</span></h2>

                        <p>Three simple steps to begin your aptitude journey.</p>

                    </div>

                    <div className="row g-4">

                        <div className="col-md-4">
                            <div className="step-card">
                                <div className="step-number">01</div>
                                <div className="step-icon">
                                    <i className="bi bi-person-plus"></i>
                                </div>
                                <h5>Create Your Account</h5>
                                <p>Register and create your personal AptiTest account.</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="step-card">
                                <div className="step-number">02</div>
                                <div className="step-icon">
                                    <i className="bi bi-pencil-square"></i>
                                </div>
                                <h5>Choose Your Test</h5>
                                <p>Select a category and attempt your favourite practice test.</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="step-card">
                                <div className="step-number">03</div>
                                <div className="step-icon">
                                    <i className="bi bi-trophy"></i>
                                </div>
                                <h5>Check Your Results</h5>
                                <p>Review your scores and identify areas for improvement.</p>
                            </div>
                        </div>

                    </div>

                </div>

            </section>


            {/* FINAL CTA */}
            <section className="cta-section">

                <div className="container">

                    <div className="cta-content">

                        <div className="cta-decoration cta-decoration-one"></div>
                        <div className="cta-decoration cta-decoration-two"></div>

                        <span>READY TO CHALLENGE YOURSELF?</span>

                        <h2>
                            Your Next Achievement
                            <br />
                            Starts With One Test.
                        </h2>

                        <p>
                            Take the first step towards improving
                            your aptitude skills today.
                        </p>

                        <Link to="/register" className="cta-button">
                            Get Started Now
                            <i className="bi bi-arrow-up-right"></i>
                        </Link>

                    </div>

                </div>

            </section>

        </main>
    );
};

export default Home;
