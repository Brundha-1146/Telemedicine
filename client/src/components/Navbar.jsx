import React from "react";
import "../styles/Navbar.css";
import {
    Link
} from "react-router-dom";

function Navbar() {

    return (

        <nav className="navbar">

            <h1 className="logo">
                TeleCare
            </h1>

            <ul className="nav-links">

                <li>
                    <Link to="/">
                        Home
                    </Link>
                </li>

                <li>
                    <Link to="/appointment">
                        Appointment
                    </Link>
                </li>

                <li>
                    <Link to="/emergency">
                        Emergency
                    </Link>
                </li>

                <li>
                    <Link to="/videocall">
                        Video Call
                    </Link>
                </li>

                <li>
                    <Link to="/payment">
                        Payment
                    </Link>
                </li>
                <li>
                    <Link to="/doctor-dashboard">
                        Doctor Dashboard
                    </Link>
                </li>

                <li>
                    <Link to="/contact">
                        Contact
                    </Link>
                </li>

                

            </ul>

        </nav>
    );
}

export default Navbar;