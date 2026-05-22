import React from "react";

import {

    useNavigate

} from "react-router-dom";

import "../styles/Dashboard.css";

function PatientDashboard() {

    const navigate = useNavigate();

    return (

        <div className="dashboard">

            {/* Heading */}

            <h1>
                Patient Dashboard
            </h1>

            {/* Dashboard Grid */}

            <div className="dashboard-grid">

                {/* Appointment */}

                <div

                    className="dashboard-card"

                    onClick={() =>
                        navigate("/appointment")
                    }

                >

                    <h2>
                        Book Appointment
                    </h2>

                    <p>
                        Schedule consultation
                        with doctors
                    </p>

                </div>

                {/* Emergency */}

                <div

                    className="dashboard-card"

                    onClick={() =>
                        navigate("/emergency")
                    }

                >

                    <h2>
                        Emergency Alert
                    </h2>

                    <p>
                        Send emergency
                        notification instantly
                    </p>

                </div>

                {/* Video Call */}

                <div

                    className="dashboard-card"

                    onClick={() =>
                        navigate("/videocall")
                    }

                >

                    <h2>
                        Video Consultation
                    </h2>

                    <p>
                        Connect with doctor
                        via video call
                    </p>

                </div>

                {/* Reports */}

                <div

                    className="dashboard-card"

                    onClick={() =>
                        navigate("/reports")
                    }

                >

                    <h2>
                        Medical Reports
                    </h2>

                    <p>
                        Access patient
                        medical history
                    </p>

                </div>

            </div>

        </div>
    );
}

export default PatientDashboard;