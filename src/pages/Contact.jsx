
import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        alert('Thank you for contacting AptiTest!');

        setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
        });
    };

    return (
        <div className="contact-page">

            {/* Hero Section */}
            <section className="contact-hero">
                <div className="container text-center">
                    <span className="contact-tag">
                        GET IN TOUCH
                    </span>

                    <h1>Contact <span>Us</span></h1>

                    <p>
                        Have a question or need assistance?
                        We are here to help you on your learning journey.
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="contact-main container">

                <div className="row g-5">

                    {/* Contact Information */}
                    <div className="col-lg-5">

                        <span className="contact-label">
                            CONTACT INFORMATION
                        </span>

                        <h2>Let's Start a Conversation</h2>

                        <p className="contact-description">
                            Feel free to reach out to us for any questions,
                            suggestions or support related to AptiTest.
                        </p>

                        <div className="contact-info-card">
                            <div className="contact-icon">
                                <i className="bi bi-envelope-fill"></i>
                            </div>
                            <div>
                                <h5>Email Us</h5>
                                <p>support@aptitest.com</p>
                            </div>
                        </div>

                        <div className="contact-info-card">
                            <div className="contact-icon">
                                <i className="bi bi-headset"></i>
                            </div>
                            <div>
                                <h5>Support</h5>
                                <p>We're here to help you.</p>
                            </div>
                        </div>

                        <div className="contact-info-card">
                            <div className="contact-icon">
                                <i className="bi bi-clock-fill"></i>
                            </div>
                            <div>
                                <h5>Working Hours</h5>
                                <p>Monday - Saturday</p>
                                <p>9:00 AM - 6:00 PM</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="col-lg-7">

                        <div className="contact-form-card">

                            <h3>Send Us a Message</h3>

                            <p>
                                Fill out the form below and share your query with us.
                            </p>

                            <form onSubmit={handleSubmit}>

                                <div className="row g-3">

                                    <div className="col-md-6">
                                        <label>Your Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            className="form-control"
                                            placeholder="Enter your name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label>Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control"
                                            placeholder="Enter your email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-12">
                                        <label>Subject</label>
                                        <input
                                            type="text"
                                            name="subject"
                                            className="form-control"
                                            placeholder="Enter subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-12">
                                        <label>Your Message</label>
                                        <textarea
                                            name="message"
                                            className="form-control"
                                            rows="5"
                                            placeholder="Write your message here..."
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        ></textarea>
                                    </div>

                                    <div className="col-12">
                                        <button
                                            type="submit"
                                            className="contact-submit-btn"
                                        >
                                            Send Message
                                            <i className="bi bi-arrow-right ms-2"></i>
                                        </button>
                                    </div>

                                </div>

                            </form>

                        </div>

                    </div>

                </div>

            </section>

            {/* Bottom Banner */}
            <section className="contact-bottom text-center">
                <div className="container">
                    <i className="bi bi-stars"></i>
                    <h2>Keep Learning. Keep Growing.</h2>
                    <p>
                        AptiTest is always here to support your journey towards success.
                    </p>
                </div>
            </section>

        </div>
    );
};

export default Contact;
