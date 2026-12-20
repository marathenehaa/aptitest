
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Test.css';

const categoryNames = {
    1: 'Quantitative Aptitude',
    2: 'Logical Reasoning',
    3: 'Verbal Ability',
    4: 'Data Interpretation',
    5: 'Technical MCQs',
    6: 'Programming'
};

const durations = {
    1: 10,
    2: 10,
    3: 10,
    4: 10,
    5: 10,
    6: 10
};

const Test = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [questions, setQuestions] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({});

    const [timeLeft, setTimeLeft] = useState(
        (durations[id] || 30) * 60
    );

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const submitLock = useRef(false);
    const autoSubmitAttempted = useRef(false);

    // Fetch questions from MongoDB
    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const token = localStorage.getItem('token');

                if (!token) {
                    navigate('/login');
                    return;
                }

                const category = categoryNames[id];

                if (!category) {
                    setError('Invalid test category.');
                    return;
                }

                const response = await axios.get(
                    'http://localhost:5000/api/questions',
                    {
                        params: { category },
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (response.data.success) {
                    setQuestions(response.data.questions || []);
                } else {
                    setError('Unable to load questions.');
                }

            } catch (err) {
                console.error('Fetch Questions Error:', err);

                setError(
                    err.response?.data?.message ||
                    'Unable to load questions. Please try again.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchQuestions();
    }, [id, navigate]);

    // Countdown Timer
    useEffect(() => {
        if (loading || submitted || submitting || !questions.length) {
            return;
        }

        if (timeLeft <= 0) {
            if (!autoSubmitAttempted.current) {
                autoSubmitAttempted.current = true;
                handleSubmit();
            }
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => Math.max(0, prev - 1));
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, submitted, submitting, loading, questions.length]);

    // Format Timer
    const formatTime = () => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    // Select Answer
    const handleAnswer = (optionIndex) => {
        setAnswers(prev => ({
            ...prev,
            [currentQuestion]: optionIndex
        }));
    };

    // Submit Test
    const handleSubmit = async () => {
        if (submitLock.current || submitted) return;

        const token = localStorage.getItem('token');

        if (!token) {
            alert('Please login again.');
            navigate('/login');
            return;
        }

        if (!questions.length) return;

        submitLock.current = true;
        setSubmitting(true);

        try {
            const submittedAnswers = Object.entries(answers).map(
                ([index, selectedOptionIndex]) => ({
                    questionId: questions[Number(index)]._id,
                    selectedOptionIndex
                })
            );

            const result = await axios.post(
                'http://localhost:5000/api/test-attempts',
                {
                    category: categoryNames[id],
                    answers: submittedAnswers
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!result.data.success) {
                throw new Error('Unable to save test result.');
            }

            setSubmitted(true);

            navigate('/result', {
                state: result.data.attempt
            });

        } catch (err) {
            console.error('Test Submission Error:', err);

            alert(
                err.response?.data?.message ||
                'Unable to submit test. Please try again.'
            );

            submitLock.current = false;
            setSubmitting(false);
        }
    };

    // Loading Screen
    if (loading) {
        return (
            <div className="container text-center py-5">
                <div className="spinner-border text-primary"></div>
                <h5 className="mt-3">Loading questions...</h5>
            </div>
        );
    }

    // Error Screen
    if (error || !questions.length) {
        return (
            <div className="container text-center py-5">
                <h3>{error || 'No questions available for this category.'}</h3>

                <button
                    className="btn btn-primary mt-3"
                    onClick={() => navigate('/categories')}
                >
                    Back to Categories
                </button>
            </div>
        );
    }

    const question = questions[currentQuestion];

    return (
        <div className="test-page">
            <div className="container py-5">

                {/* Test Header */}
                <div className="test-header">
                    <div>
                        <span className="test-badge">
                            APTITUDE ASSESSMENT
                        </span>

                        <h2>{categoryNames[id]}</h2>

                        <p>
                            Question {currentQuestion + 1} of {questions.length}
                        </p>
                    </div>

                    <div className="test-timer">
                        <i className="bi bi-clock"></i>
                        <span>{formatTime()}</span>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="test-progress">
                    <div
                        className="test-progress-bar"
                        style={{
                            width: `${((currentQuestion + 1) / questions.length) * 100}%`
                        }}
                    ></div>
                </div>

                <div className="row g-4 mt-3">

                    {/* Question Section */}
                    <div className="col-lg-8">
                        <div className="test-question-card">

                            <span className="question-number">
                                QUESTION {currentQuestion + 1}
                            </span>

                            <h3>{question.question}</h3>

                            <p className="select-answer-text">
                                Select the correct answer.
                            </p>

                            {/* Options */}
                            <div className="test-options">
                                {question.options.map((option, index) => (
                                    <label
                                        key={index}
                                        className={`test-option ${
                                            answers[currentQuestion] === index
                                                ? 'selected'
                                                : ''
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name={`question-${currentQuestion}`}
                                            checked={
                                                answers[currentQuestion] === index
                                            }
                                            onChange={() => handleAnswer(index)}
                                            disabled={submitting || submitted}
                                        />

                                        <span className="option-letter">
                                            {String.fromCharCode(65 + index)}
                                        </span>

                                        <span>{option}</span>
                                    </label>
                                ))}
                            </div>

                            {/* Navigation Buttons */}
                            <div className="test-navigation">
                                <button
                                    className="test-prev-btn"
                                    disabled={
                                        currentQuestion === 0 || submitting
                                    }
                                    onClick={() =>
                                        setCurrentQuestion(prev => prev - 1)
                                    }
                                >
                                    <i className="bi bi-arrow-left"></i>
                                    Previous
                                </button>

                                {currentQuestion < questions.length - 1 ? (
                                    <button
                                        className="test-next-btn"
                                        disabled={submitting}
                                        onClick={() =>
                                            setCurrentQuestion(prev => prev + 1)
                                        }
                                    >
                                        Next Question
                                        <i className="bi bi-arrow-right"></i>
                                    </button>
                                ) : (
                                    <button
                                        className="test-submit-btn"
                                        disabled={submitting || submitted}
                                        onClick={handleSubmit}
                                    >
                                        {submitting ? 'Saving Result...' : 'Submit Test'}
                                        <i className="bi bi-check-circle"></i>
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Question Palette */}
                    <div className="col-lg-4">
                        <div className="test-palette-card">

                            <h4>Question Palette</h4>

                            <p>
                                Click a number to navigate to that question.
                            </p>

                            <div className="question-palette">
                                {questions.map((item, index) => (
                                    <button
                                        key={item._id}
                                        disabled={submitting}
                                        className={`
                                            ${currentQuestion === index ? 'active' : ''}
                                            ${answers[index] !== undefined ? 'answered' : ''}
                                        `}
                                        onClick={() => setCurrentQuestion(index)}
                                    >
                                        {index + 1}
                                    </button>
                                ))}
                            </div>

                            <div className="palette-legend">
                                <span>
                                    <i className="answered-dot"></i>
                                    Answered
                                </span>

                                <span>
                                    <i className="unanswered-dot"></i>
                                    Not Answered
                                </span>
                            </div>

                            <button
                                className="palette-submit-btn"
                                disabled={submitting || submitted}
                                onClick={handleSubmit}
                            >
                                {submitting ? 'Saving Result...' : 'Submit Test'}
                            </button>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Test;
