import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import "../styles/Register.css";

function Register() {

    const navigate = useNavigate();

    const [registerData, setRegisterData] = useState({

        name: "",

        email: "",

        phone: "",

        password: "",

        role: "Patient"

    });

    /* Handle Input */

    const handleChange = (e) => {

        setRegisterData({

            ...registerData,

            [e.target.name]: e.target.value

        });

    };

    /* Register */

    const handleRegister = async () => {

        try {

            /* Store User */

            localStorage.setItem(

                "registeredUser",

                JSON.stringify(registerData)

            );

            /* Move to Login */

            navigate("/login");

        } catch (error) {

            console.log(error);

            alert(
                "Registration Failed"
            );
        }
    };

    return (

        <div className="register-container">

            <div className="register-box">

                <h1>
                    Register
                </h1>

                {/* Name */}

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Full Name"
                    onChange={handleChange}
                />

                {/* Email */}

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    onChange={handleChange}
                />

                {/* Phone */}

                <input
                    type="tel"
                    name="phone"
                    placeholder="Enter Phone Number"
                    onChange={handleChange}
                />

                {/* Password */}

                <input
                    type="password"
                    name="password"
                    placeholder="Create Password"
                    onChange={handleChange}
                />

                {/* Role */}

                <select
                    name="role"
                    onChange={handleChange}
                >

                    <option>
                        Patient
                    </option>

                    <option>
                        Doctor
                    </option>

                    <option>
                        Nurse
                    </option>

                </select>

                {/* Button */}

                <button
                    onClick={handleRegister}
                >

                    Register

                </button>

            </div>

        </div>
    );
}

export default Register;