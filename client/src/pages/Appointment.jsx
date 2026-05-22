import React, {

    useState

} from "react";

import {

    useNavigate

} from "react-router-dom";

import "../styles/Appointment.css";

function Appointment() {

    /* Navigation */

    const navigate = useNavigate();

    /* Form Data */

    const [appointmentData,
    setAppointmentData] = useState({

        patientName: "",

        email: "",

        phone: "",

        doctor: "",

        department: "",

        appointmentDate: "",

        appointmentTime: "",

        gender: "",

        address: "",

        symptoms: ""

    });

    /* Handle Input */

    const handleChange = (e) => {

        setAppointmentData({

            ...appointmentData,

            [e.target.name]:
            e.target.value

        });
    };

    /* Book Appointment */

    const handleAppointment =
    async () => {

        try {

            const response =
            await fetch(

                "http://localhost:5000/api/appointments",

                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                        "application/json"

                    },

                    body: JSON.stringify(
                        appointmentData
                    )

                }

            );

            /* Check Error */

            if (!response.ok) {

                throw new Error(
                    "Appointment Failed"
                );
            }

            /* Navigate to Payment */

            navigate("/payment");

        } catch (error) {

            console.log(error);

            alert(
                "Unable to Book Appointment"
            );
        }
    };

    return (

        <div className="appointment-page">

            <div className="appointment-container">

                {/* Heading */}

                <h1>
                    Appointment Booking
                </h1>

                {/* Patient Name */}

                <label>
                    Patient Name
                </label>

                <input
                    type="text"
                    name="patientName"
                    placeholder="Enter Patient Name"
                    onChange={handleChange}
                />

                {/* Email */}

                <label>
                    Email
                </label>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    onChange={handleChange}
                />

                {/* Phone */}

                <label>
                    Phone Number
                </label>

                <input
                    type="tel"
                    name="phone"
                    placeholder="Enter Phone Number"
                    onChange={handleChange}
                />

                {/* Doctor */}

                <label>
                    Doctor Name
                </label>

                <select
                    name="doctor"
                    onChange={handleChange}
                >

                    <option value="">
                        -- Select Doctor --
                    </option>

                    <option>
                        Dr. Sharma
                    </option>

                    <option>
                        Dr. Kumar
                    </option>

                    <option>
                        Dr. Priya
                    </option>

                    <option>
                        Dr. Reddy
                    </option>

                </select>

                {/* Department */}

                <label>
                    Department
                </label>

                <select
                    name="department"
                    onChange={handleChange}
                >

                    <option value="">
                        -- Select Department --
                    </option>

                    <option>
                        Cardiology
                    </option>

                    <option>
                        Neurology
                    </option>

                    <option>
                        Orthopedics
                    </option>

                    <option>
                        Dermatology
                    </option>

                </select>

                {/* Appointment Date */}

                <label>
                    Appointment Date
                </label>

                <input
                    type="date"
                    name="appointmentDate"
                    onChange={handleChange}
                />

                {/* Appointment Time */}

                <label>
                    Appointment Time
                </label>

                <input
                    type="time"
                    name="appointmentTime"
                    onChange={handleChange}
                />

                {/* Gender */}

                <label>
                    Gender
                </label>

                <select
                    name="gender"
                    onChange={handleChange}
                >

                    <option value="">
                        -- Select Gender --
                    </option>

                    <option>
                        Male
                    </option>

                    <option>
                        Female
                    </option>

                    <option>
                        Other
                    </option>

                </select>

                {/* Address */}

                <label>
                    Address
                </label>

                <input
                    type="text"
                    name="address"
                    placeholder="Enter Address"
                    onChange={handleChange}
                />

                {/* Symptoms */}

                <label>
                    Symptoms / Problem
                </label>

                <textarea
                    rows="4"
                    name="symptoms"
                    placeholder="Describe Symptoms"
                    onChange={handleChange}
                ></textarea>

                {/* Button */}

                <button
                    onClick={handleAppointment}
                >

                    Confirm Appointment

                </button>

            </div>

        </div>
    );
}

export default Appointment;