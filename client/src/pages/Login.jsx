import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import "../styles/Login.css";

function Login() {

    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({

        email: "",

        password: ""

    });

    /* Handle Input */

    const handleChange = (e) => {

        setLoginData({

            ...loginData,

            [e.target.name]: e.target.value

        });

    };

    /* Login */

    const handleLogin = async () => {

        try {

            /* Patient Login */

            if (

                loginData.email ===
                "patient@gmail.com"

                &&

                loginData.password ===
                "patient123"

            ) {

                localStorage.setItem(
                    "patientAuth",
                    "true"
                );

                navigate(
                    "/patient-dashboard"
                );

            }

            /* Doctor Login */

             if (

                loginData.email ===
                "doctor@gmail.com"

                &&

                loginData.password ===
                "doctor123"

            ) {

                localStorage.setItem(
                    "doctorAuth",
                    "true"
                );

                navigate(
                    "/doctor-dashboard"
                );

            }

            else {

                alert(
                    "Invalid Email or Password"
                );
            }

        } catch (error) {

            console.log(error);

            alert(
                "Login Failed"
            );
        }
    };

    return (

        <div className="login-container">

            <div className="login-box">

                <h1>
                    Login
                </h1>

                {/* Email */}

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    onChange={handleChange}
                />

                {/* Password */}

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    onChange={handleChange}
                />

                {/* Button */}

                <button
                    onClick={handleLogin}
                >

                    Login

                </button>

            </div>

        </div>
    );
}

export default Login;