
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Test.css';

const questionData = {
    1: [
        {
            question: 'What is 20% of 250?',
            options: ['25', '40', '50', '60'],
            answer: '50'
        },
        {
            question: 'What is the square of 12?',
            options: ['124', '144', '132', '154'],
            answer: '144'
        },
        {
            question: 'A product costs ₹500. What is its price after a 10% discount?',
            options: ['₹450', '₹400', '₹475', '₹490'],
            answer: '₹450'
        }
    ],

    2: [
        {
            question: 'Find the next number: 2, 4, 8, 16, ?',
            options: ['24', '30', '32', '36'],
            answer: '32'
        },
        {
            question: 'Which one is different?',
            options: ['Apple', 'Mango', 'Carrot', 'Banana'],
            answer: 'Carrot'
        },
        {
            question: 'If A = 1, B = 2, what is the value of C?',
            options: ['1', '2', '3', '4'],
            answer: '3'
        }
    ],

    3: [
        {
            question: 'Choose the correct spelling.',
            options: ['Recieve', 'Receive', 'Receeve', 'Receve'],
            answer: 'Receive'
        },
        {
            question: 'Choose the synonym of Happy.',
            options: ['Sad', 'Angry', 'Joyful', 'Weak'],
            answer: 'Joyful'
        },
        {
            question: 'Select the correct sentence.',
            options: [
                'She go to school.',
                'She going to school.',
                'She goes to school.',
                'She gone to school.'
            ],
            answer: 'She goes to school.'
        }
    ],

    4: [
        {
            question: 'What is the average of 10, 20 and 30?',
            options: ['15', '20', '25', '30'],
            answer: '20'
        },
        {
            question: 'What is 25% of 400?',
            options: ['50', '75', '100', '125'],
            answer: '100'
        },
        {
            question: 'Which chart is commonly used to show parts of a whole?',
            options: ['Bar Chart', 'Pie Chart', 'Line Chart', 'Histogram'],
            answer: 'Pie Chart'
        }
    ],

    5: [
        {
            question: 'Which language is used to structure web pages?',
            options: ['CSS', 'HTML', 'Java', 'Python'],
            answer: 'HTML'
        },
        {
            question: 'Which command is used to retrieve data from SQL?',
            options: ['INSERT', 'UPDATE', 'SELECT', 'DELETE'],
            answer: 'SELECT'
        },
        {
            question: 'Which data structure follows FIFO?',
            options: ['Stack', 'Queue', 'Tree', 'Graph'],
            answer: 'Queue'
        }
    ],

    6: [
        {
            question: 'Which keyword declares a variable in JavaScript?',
            options: ['var', 'int', 'define', 'string'],
            answer: 'var'
        },
        {
            question: 'Which loop executes at least once?',
            options: ['for', 'while', 'do-while', 'forEach'],
            answer: 'do-while'
        },
        {
            question: 'Which symbol is used for strict equality in JavaScript?',
            options: ['=', '==', '===', '!='],
            answer: '==='
        }
    ]
};

const categoryNames = {
    1: 'Quantitative Aptitude',
    2: 'Logical Reasoning',
    3: 'Verbal Ability',
    4: 'Data Interpretation',
    5: 'Technical MCQs',
    6: 'Programming'
};

const durations = {
    1: 30,
    2: 30,
    3: 25,
    4: 25,
    5: 40,
    6: 35
};

const Test = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const questions = questionData[id] || [];

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({});

    const [timeLeft, setTimeLeft] = useState(
        (durations[id] || 30) * 60
    );

    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const submitLock = useRef(false);
    const autoSubmitAttempted = useRef(false);

    // Countdown Timer
    useEffect(() => {

        if (submitted || submitting) return;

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

    }, [timeLeft, submitted, submitting]);

    // Format Timer
    const formatTime = () => {

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    // Select Answer
    const handleAnswer = (answer) => {

        setAnswers(prev => ({
            ...prev,
            [currentQuestion]: answer
        }));

    };

    // Submit Test and Save Result in MongoDB
    const handleSubmit = async () => {

        if (submitLock.current || submitted) return;

        const token = localStorage.getItem('token');

        if (!token) {
            alert('Please login again to submit your test.');
            navigate('/login');
            return;
        }

        if (!questions.length) return;

        submitLock.current = true;
        setSubmitting(true);

        try {

            // Calculate attempted questions
            const attempted = Object.keys(answers).length;

            // Calculate correct answers
            const correctAnswers = questions.filter(
                (question, index) =>
                    answers[index] === question.answer
            ).length;

            // Calculate incorrect answers
            const incorrectAnswers = attempted - correctAnswers;

            // Calculate unanswered questions
            const unanswered = questions.length - attempted;

            // Calculate percentage
            const percentage = Math.round(
                (correctAnswers / questions.length) * 100
            );

            // Prepare result
            const result = {
                category: categoryNames[id],
                totalQuestions: questions.length,
                attempted: attempted,
                correctAnswers: correctAnswers,
                incorrectAnswers: incorrectAnswers,
                unanswered: unanswered,
                score: correctAnswers,
                percentage: percentage
            };

            // Save result in MongoDB
            const response = await axios.post(
                'http://localhost:5000/api/test-attempts',
                result,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!response.data.success) {
                throw new Error('Unable to save test result.');
            }

            // Mark test as submitted
            setSubmitted(true);

            // Navigate to Result Page
            navigate('/result', {
                state: result
            });

        } catch (error) {

            console.error('Test submission error:', error);

            const message =
                error.response?.data?.message ||
                error.message ||
                'Something went wrong while saving your result.';

            alert(message);

            submitLock.current = false;

            setSubmitting(false);

        }

    };

    // If questions are not available
    if (!questions.length) {

        return (
            <div className="container text-center py-5">

                <h3>Questions are not available.</h3>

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
                                            answers[currentQuestion] === option
                                                ? 'selected'
                                                : ''
                                        }`}
                                    >

                                        <input
                                            type="radio"
                                            name={`question-${currentQuestion}`}
                                            checked={
                                                answers[currentQuestion] === option
                                            }
                                            onChange={() => handleAnswer(option)}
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
                                    disabled={currentQuestion === 0 || submitting}
                                    onClick={() =>
                                        setCurrentQuestion(currentQuestion - 1)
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
                                            setCurrentQuestion(currentQuestion + 1)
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
                                        key={index}
                                        disabled={submitting}
                                        className={`
                                            ${currentQuestion === index ? 'active' : ''}
                                            ${answers[index] ? 'answered' : ''}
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
