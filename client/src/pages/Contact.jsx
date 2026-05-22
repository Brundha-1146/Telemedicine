import React from "react";
import "../styles/Contact.css";
function Contact() {

    return (

        <div className="contact-page">

            {/* Top Header */}

            <div className="contact-header">

                <h1>
                    Contact Us
                </h1>

            </div>

            {/* Contact Container */}

            <div className="contact-container">

                <h2 style={{ textAlign: "center" }}>
                    We'd Love to Hear From You
                </h2>

                <div className="contact-content">

                    {/* Hospital Details */}

                    <div className="hospital-details">

                        <h3>
                            Hospital Address
                        </h3>

                        <p>
                            TeleCare Multi Speciality Hospital
                        </p>

                        <p>
                            No.45 Anna Salai,
                            Chennai, Tamil Nadu
                        </p>

                        <p>
                            <strong>Phone:</strong>
                            +91 98765 43210
                        </p>

                        <p>
                            <strong>Email:</strong>
                            telecarehospital@gmail.com
                        </p>

                        <p>
                            <strong>Emergency:</strong>
                            24/7 Available
                        </p>

                        <p>
                            <strong>Timings:</strong>
                            6:00 AM - 11:00 PM
                        </p>

                    </div>

                    {/* Contact Form */}

                    <div className="contact-form">

                        <label>
                            Full Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter your name"
                        />

                        <label>
                            Email
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                        />

                        <label>
                            Message
                        </label>

                        <textarea
                            rows="5"
                            placeholder="Your message..."
                        ></textarea>

                        <button>
                            Send Message
                        </button>

                    </div>

                </div>

                {/* Google Map */}

                <div className="map-container">

                    <iframe
                        title="Hospital Location"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.197257902672!2d78.693713!3d10.790483!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf51f6c7b0f6d%3A0x7e6c0e3f7d6f2d11!2sManghalam%20Towers!5e0!3m2!1sen!2sin!4v1715779200000!5m2!1sen!2sin"
                        width="100%"
                        height="300"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                    ></iframe>

                </div>

                {/* Back Button */}

                <div className="back-home">

                    <button>
                        Back to Home
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Contact;