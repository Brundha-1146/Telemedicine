import React from "react";

import {

    Navigate

} from "react-router-dom";

function DoctorProtectedRoute({

    children

}) {

    const isDoctor =
    localStorage.getItem(
        "doctorAuth"
    );

    if (!isDoctor) {

        return <Navigate to="/doctor-login" />;
    }

    return children;
}

export default DoctorProtectedRoute;