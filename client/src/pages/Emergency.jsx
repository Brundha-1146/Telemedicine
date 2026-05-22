import React, {

    useState

} from "react";

import "../styles/Emergency.css";

function Emergency() {

    const [emergencyData,
setEmergencyData] =
useState({

    patientName: "",

    patientEmail: "",

    disease: "",

    severity: ""

});

    const [responseMessage,
    setResponseMessage] =
    useState("");

    /* Handle Input */

    const handleChange = (e) => {

        setEmergencyData({

            ...emergencyData,

            [e.target.name]:
            e.target.value

        });
    };

    /* Send Emergency */

    const sendEmergency =
    async () => {

        try {

            const response =
            await fetch(

                "http://localhost:5000/api/emergency",

                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                        "application/json"

                    },

                    body: JSON.stringify(
                        emergencyData
                    )

                }

            );

            const data =
            await response.json();

            setResponseMessage(

                data.message
            );

        } catch (error) {

            console.log(error);

            alert(
                "Emergency Failed"
            );
        }
    };

    return (

        <div className="emergency-page">

            <div className="emergency-box">

                <h1>
                    Emergency Alert
                </h1>

                {/* Name */}

                <input
                    type="text"
                    name="patientName"
                    placeholder="Patient Name"
                    onChange={handleChange}
                />
                <input
    type="email"
    name="patientEmail"
    placeholder="Patient Email"
    onChange={handleChange}
/>

                {/* Disease */}

                <select
                    name="disease"
                    onChange={handleChange}
                >

                    <option value="">
                        Select Specialist
                    </option>

                    <option value="Cardiology">
                        Cardiology
                    </option>

                    <option value="Neurology">
                        Neurology
                    </option>

                </select>

                {/* Severity */}

                <select
                    name="severity"
                    onChange={handleChange}
                >

                    <option value="">
                        Select Severity
                    </option>

                    <option>
                        Low
                    </option>

                    <option>
                        Medium
                    </option>

                    <option>
                        Critical
                    </option>

                </select>

                {/* Button */}

                <button
                    className="emergency-btn"
                    onClick={sendEmergency}
                >

                    Send Emergency Alert

                </button>

                {/* Message */}

                <h3>
                    {responseMessage}
                </h3>

            </div>

        </div>
    );
}

export default Emergency;