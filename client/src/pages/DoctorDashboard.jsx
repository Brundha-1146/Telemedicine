import React, {

    useEffect,
    useState

} from "react";

import socket from "../socket";

import "../styles/Dashboard.css";

function DoctorDashboard() {

    /* =========================
       STATES
    ========================== */

    const [appointments,
    setAppointments] =
    useState([]);

    const [status,
    setStatus] =
    useState("Offline");

    const [emergency,
    setEmergency] =
    useState("");

    const [acceptedPatient,
    setAcceptedPatient] =
    useState("");

    /* =========================
       DOCTOR ID
    ========================== */

    const doctorId =
    "6a0f1b87bd352b91882b153b";

    /* =========================
       GO ONLINE
    ========================== */

    const goOnline = () => {

        socket.emit(

            "doctorOnline",

            doctorId

        );

        setStatus("Online");

    };

    /* =========================
       GO OFFLINE
    ========================== */

    const goOffline = () => {

        socket.emit(

            "doctorOffline",

            doctorId

        );

        setStatus("Offline");

    };

    /* =========================
       FETCH APPOINTMENTS
    ========================== */

    useEffect(() => {

        fetchAppointments();

    }, []);

    const fetchAppointments =
    async () => {

        try {

            const response =
            await fetch(

                "http://localhost:5000/api/appointments"

            );

            const data =
            await response.json();

            setAppointments(data);

        } catch (error) {

            console.log(error);

        }

    };

    /* =========================
       EMERGENCY SOCKET
    ========================== */

    useEffect(() => {

        socket.on(

            "receiveEmergency",

            (data) => {

                setEmergency(

                    `${data.patientName}
                    needs immediate help`
                );

            }

        );

        return () => {

            socket.off(
                "receiveEmergency"
            );

        };

    }, []);

    /* =========================
       ACCEPT EMERGENCY
    ========================== */

    const acceptEmergency =
    (patientName) => {

        setAcceptedPatient(

            `${patientName}
            Emergency Accepted`
        );

        socket.emit(

            "doctorBusy",

            doctorId

        );

    };

    /* =========================
       REJECT EMERGENCY
    ========================== */

    const rejectEmergency =
    (patientName) => {

        setAcceptedPatient(

            `${patientName}
            Emergency Rejected`
        );

        socket.emit(

            "doctorFree",

            doctorId

        );

    };

    /* =========================
       JSX
    ========================== */

    return (

        <div className="dashboard">

            <h1>
                Doctor Dashboard
            </h1>

            {/* =========================
               STATUS SECTION
            ========================== */}

            <div className="doctor-status">

                <h2>

                    Status:
                    {status}

                </h2>

                <button
                    className="online-btn"
                    onClick={goOnline}
                >

                    Go Online

                </button>

                <button
                    className="offline-btn"
                    onClick={goOffline}
                >

                    Go Offline

                </button>

            </div>

            {/* =========================
               EMERGENCY ALERT
            ========================== */}

            {emergency && (

                <div className="emergency-alert">

                    🚨 {emergency}

                </div>

            )}

            {/* =========================
               ACCEPT / REJECT STATUS
            ========================== */}

            {acceptedPatient && (

                <div className="accepted-box">

                    {acceptedPatient}

                </div>

            )}

            {/* =========================
               APPOINTMENTS
            ========================== */}

            <div className="appointment-section">

                <h2>
                    Patient Appointments
                </h2>

                {appointments.length === 0 ? (

                    <p>
                        No Appointments Found
                    </p>

                ) : (

                    appointments.map(

                        (item, index) => (

                            <div
                                key={index}
                                className="appointment-card"
                            >

                                <h3>
                                    {
                                        item.patientName
                                    }
                                </h3>

                                <p>
                                    Doctor:
                                    {item.doctor}
                                </p>

                                <p>
                                    Department:
                                    {item.department}
                                </p>

                                <p>
                                    Date:
                                    {item.appointmentDate}
                                </p>

                                <p>
                                    Time:
                                    {item.appointmentTime}
                                </p>

                                <p>
                                    Symptoms:
                                    {item.symptoms}
                                </p>

                                {/* =========================
                                   BUTTONS
                                ========================== */}

                                <div className="emergency-actions">

                                    <button

                                        className="accept-btn"

                                        onClick={() =>
                                            acceptEmergency(
                                                item.patientName
                                            )
                                        }

                                    >

                                        Accept Emergency

                                    </button>

                                    <button

                                        className="reject-btn"

                                        onClick={() =>
                                            rejectEmergency(
                                                item.patientName
                                            )
                                        }

                                    >

                                        Reject Emergency

                                    </button>

                                </div>

                            </div>

                        )

                    )

                )}

            </div>

        </div>
    );
}

export default DoctorDashboard;