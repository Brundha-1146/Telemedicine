import React from "react";
import "../styles/Home.css";
function Home() {

    return (

        <div>

            <section className="hero">

                <div className="overlay">

                    <h1>
                        Book Your Doctor Appointment Online
                    </h1>

                    <p>
                        24/7 Emergency Healthcare
                        Support with Video Consultation
                    </p>

                    <div className="buttons">

                        <button className="book-btn">
                            Get Started
                        </button>

                    </div>

                </div>

            </section>

            {/* Services */}

            <section className="services">

                <h2>
                    Our Services
                </h2>

                <div className="service-container">

                    <div className="card">

                        <h3>
                            Appointment Booking
                        </h3>

                        <p>
                            Book appointments online
                            with doctors.
                        </p>

                    </div>

                    <div className="card">

                        <h3>
                            Video Consultation
                        </h3>

                        <p>
                            Real-time video consultation
                            with doctors.
                        </p>

                    </div>

                    <div className="card">

                        <h3>
                            Emergency Alert
                        </h3>

                        <p>
                            Send emergency alerts
                            immediately.
                        </p>

                    </div>

                    <div className="card">

                        <h3>
                            Nurse Support
                        </h3>

                        <p>
                            Alternative nurse support
                            available anytime.
                        </p>

                    </div>

                </div>

            </section>

        </div>
    );
}

export default Home;