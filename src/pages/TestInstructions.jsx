
import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import './TestInstructions.css';

const categories = [
    {
        id: 1,
        name: 'Quantitative Aptitude',
        questions: 10,
        duration: 10,
        level: 'Beginner to Advanced'
    },
    {
        id: 2,
        name: 'Logical Reasoning',
        questions: 10,
        duration: 10,
        level: 'Intermediate'
    },
    {
        id: 3,
        name: 'Verbal Ability',
        questions: 10,
        duration: 10,
        level: 'Beginner'
    },
    {
        id: 4,
        name: 'Data Interpretation',
        questions: 10,
        duration: 10,
        level: 'Intermediate'
    },
    {
        id: 5,
        name: 'Technical MCQs',
        questions: 10,
        duration: 10,
        level: 'Intermediate'
    },
    {
        id: 6,
        name: 'Programming',
        questions: 10,
        duration: 10,
        level: 'Advanced'
    }
];

const TestInstructions = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const category = categories.find(
        (item) => item.id === Number(id)
    );

    if (!category) {
        return (
            <div className="container text-center py-5">
                <h3>Category Not Found</h3>
                <Link to="/categories" className="btn btn-primary mt-3">
                    Back to Categories
                </Link>
            </div>
        );
    }

    const handleStartTest = () => {
        navigate(`/start-test/${category.id}`);
    };

    return (

        <div className="instructions-page">

            <div className="container py-5">

                {/* Heading */}
                <div className="instructions-heading text-center">

                    <span className="instructions-badge">
                        <i className="bi bi-info-circle"></i>
                        TEST INSTRUCTIONS
                    </span>

                    <h1>Before You Start</h1>

                    <p>
                        Please read all the instructions carefully
                        before starting your aptitude test.
                    </p>

                </div>

                {/* Test Details */}
                <div className="instructions-card">

                    <h3>{category.name}</h3>

                    <div className="row g-4 mt-2">

                        <div className="col-md-4">
                            <div className="instruction-stat">
                                <i className="bi bi-question-circle"></i>
                                <h4>{category.questions}</h4>
                                <p>Total Questions</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="instruction-stat">
                                <i className="bi bi-clock"></i>
                                <h4>{category.duration} Minutes</h4>
                                <p>Test Duration</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="instruction-stat">
                                <i className="bi bi-bar-chart"></i>
                                <h4>{category.level}</h4>
                                <p>Difficulty Level</p>
                            </div>
                        </div>

                    </div>

                    <hr />

                    {/* Rules */}
                    <div className="instruction-rules">

                        <h4>
                            <i className="bi bi-list-check"></i>
                            General Instructions
                        </h4>

                        <ul>
                            <li>Read every question carefully.</li>
                            <li>Each question has multiple-choice answers.</li>
                            <li>Select only one answer for each question.</li>
                            <li>Manage your time carefully.</li>
                            <li>Do not refresh or close the test window during the test.</li>
                            <li>Submit your test before the timer expires.</li>
                            <li>Your result will be displayed after submission.</li>
                        </ul>

                    </div>

                    {/* Navigation Buttons */}
                    <div className="instructions-buttons">

                        <button
                            className="instructions-back-btn"
                            onClick={() => navigate('/categories')}
                        >
                            <i className="bi bi-arrow-left"></i>
                            Back to Categories
                        </button>

                        <button
                            className="instructions-start-btn"
                            onClick={handleStartTest}
                        >
                            Start Test
                            <i className="bi bi-arrow-right"></i>
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default TestInstructions;
