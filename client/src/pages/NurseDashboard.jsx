import React from "react";
import "../styles/Dashboard.css";

function NurseDashboard() {

    return (

        <div className="dashboard">

            <h1>
                Nurse Dashboard
            </h1>

            <div className="dashboard-grid">

                <div className="dashboard-card">
                    Assigned Patients
                </div>

                <div className="dashboard-card">
                    Emergency Cases
                </div>

                <div className="dashboard-card">
                    Video Support
                </div>

                <div className="dashboard-card">
                    Reports
                </div>

            </div>

        </div>
    );
}

export default NurseDashboard;