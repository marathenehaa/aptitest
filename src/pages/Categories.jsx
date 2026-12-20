
import React from 'react';
import { Link } from 'react-router-dom';
import './Categories.css';

const categories = [
  {
    id: 1,
    icon: 'bi-calculator',
    name: 'Quantitative Aptitude',
    description: 'Improve your mathematical skills with numbers, percentages, profit and loss.',
    questions: 10,
    duration: '10 Minutes',
    level: 'Beginner to Advanced',
    color: 'purple'
  },
  {
    id: 2,
    icon: 'bi-puzzle',
    name: 'Logical Reasoning',
    description: 'Develop problem-solving skills through puzzles, patterns and logical questions.',
    questions: 10,
    duration: '10 Minutes',
    level: 'Intermediate',
    color: 'blue'
  },
  {
    id: 3,
    icon: 'bi-chat-square-text',
    name: 'Verbal Ability',
    description: 'Improve English grammar, vocabulary, comprehension and communication.',
    questions: 10,
    duration: '10 Minutes',
    level: 'Beginner',
    color: 'pink'
  },
  {
    id: 4,
    icon: 'bi-bar-chart',
    name: 'Data Interpretation',
    description: 'Practice charts, tables, graphs and data-based problem solving.',
    questions: 10,
    duration: '10 Minutes',
    level: 'Intermediate',
    color: 'orange'
  },
  {
    id: 5,
    icon: 'bi-code-slash',
    name: 'Technical MCQs',
    description: 'Test your knowledge of programming, DBMS, networking and computer science.',
    questions: 10,
    duration: '10 Minutes',
    level: 'Intermediate',
    color: 'green'
  },
  {
    id: 6,
    icon: 'bi-laptop',
    name: 'Programming',
    description: 'Practice coding concepts, output questions, logic and programming fundamentals.',
    questions: 10,
    duration: '10 Minutes',
    level: 'Advanced',
    color: 'cyan'
  }
];

function Categories() {
  return (
    <div className="categories-page">

      {/* Page Heading */}
      <section className="category-hero">
        <div className="container text-center">
          <span className="category-badge">
            <i className="bi bi-stars"></i> EXPLORE AND LEARN
          </span>

          <h1>
            Choose Your <span>Learning Path</span>
          </h1>

          <p>
            Select a category, practice questions and improve
            your skills with AptiTest.
          </p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="category-section container">

        <div className="category-section-heading">
          <div>
            <h2>Explore Categories</h2>
            <p>Choose a subject and start your preparation.</p>
          </div>

          <span className="category-count">
            06 Categories Available
          </span>
        </div>

        <div className="row g-4">

          {categories.map((item) => (
            <div className="col-lg-4 col-md-6" key={item.id}>

              <div className="category-card">

                <div className={`category-icon ${item.color}`}>
                  <i className={`bi ${item.icon}`}></i>
                </div>

                <h3>{item.name}</h3>

                <p className="category-description">
                  {item.description}
                </p>

                <div className="category-details">
                  <span>
                    <i className="bi bi-question-circle"></i>
                    {item.questions} Questions
                  </span>

                  <span>
                    <i className="bi bi-clock"></i>
                    {item.duration}
                  </span>
                </div>

                <div className="category-level">
                  <i className="bi bi-bar-chart-line"></i>
                  {item.level}
                </div>

                <Link
                  to={`/test-instructions/${item.id}`}
                  className="category-start-btn"
                >
                  Start Test
                  <i className="bi bi-arrow-right"></i>
                </Link>

              </div>

            </div>
          ))}

        </div>
      </section>

      {/* Bottom Information */}
      <section className="category-bottom container">
        <div>
          <i className="bi bi-lightbulb"></i>
          <h3>Practice Makes Progress!</h3>
          <p>
            Consistent practice helps you build confidence
            and improve your performance.
          </p>
        </div>
      </section>

    </div>
  );
}

export default Categories;
