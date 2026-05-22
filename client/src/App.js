import React from "react";

import {

    BrowserRouter,

    Routes,

    Route

} from "react-router-dom";

/* Pages */

import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Appointment from "./pages/Appointment";

import Payment from "./pages/Payment";

import Emergency from "./pages/Emergency";

import VideoCall from "./pages/VideoCall";

import PatientDashboard from "./pages/PatientDashboard";

import DoctorDashboard from "./pages/DoctorDashboard";

import DoctorLogin from "./pages/DoctorLogin";

/* Components */

import Navbar from "./components/Navbar";

import DoctorProtectedRoute
from "./components/DoctorProtectedRoute";

function App() {

    return (

        <BrowserRouter>

            {/* Navbar */}

            <Navbar />

            {/* Routes */}

            <Routes>

                {/* Home */}

                <Route
                    path="/"
                    element={<Home />}
                />
                <Route
    path="/login"
    element={<Login />}
/>

<Route
    path="/register"
    element={<Register />}
/>
<Route
    path="/contact"
    element={<Contact />}
/>

                
                {/* Appointment */}

                <Route
                    path="/appointment"
                    element={<Appointment />}
                />

                {/* Payment */}

                <Route
                    path="/payment"
                    element={<Payment />}
                />

                {/* Emergency */}

                <Route
                    path="/emergency"
                    element={<Emergency />}
                />

                {/* Video Call */}

                <Route
                    path="/videocall"
                    element={<VideoCall />}
                />

                {/* Patient Dashboard */}

                <Route
                    path="/patient-dashboard"
                    element={<PatientDashboard />}
                />

                {/* Doctor Login */}

                <Route
                    path="/doctor-login"
                    element={<DoctorLogin />}
                />

                {/* Protected Doctor Dashboard */}

                <Route
                    path="/doctor-dashboard"

                    element={

                        <DoctorProtectedRoute>

                            <DoctorDashboard />

                        </DoctorProtectedRoute>

                    }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;