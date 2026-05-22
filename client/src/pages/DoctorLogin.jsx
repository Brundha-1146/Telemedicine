import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import "../styles/Login.css";

function DoctorLogin() {

    const navigate = useNavigate();

    const [doctorData, setDoctorData] = useState({

        email: "",

        password: ""

    });

    const handleChange = (e) => {

        setDoctorData({

            ...doctorData,

            [e.target.name]: e.target.value

        });

    };

    /* Doctor Authentication */

    const handleLogin = () => {

        /* Unique Doctor Credentials */

        if (

            doctorData.email ===
            "doctor@gmail.com"

            &&

            doctorData.password ===
            "doctor123"

        ) {

            localStorage.setItem(
                "doctorAuth",
                "true"
            );

           try {

    navigate("/doctor-dashboard");

} catch (error) {

    alert("Invalid Credentials");
}

        } else {

            alert(
                "Invalid Doctor Credentials"
            );
        }
    };

    return (

        <div className="login-container">

            <div className="login-box">

                <h1>
                    Doctor Login
                </h1>

                <input
                    type="email"
                    name="email"
                    placeholder="Doctor Email"
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                />

                <button
                    onClick={handleLogin}
                >

                    Login

                </button>

            </div>

        </div>
    );
}

export default DoctorLogin;