import React, {

    useState

} from "react";

import {

    useNavigate

} from "react-router-dom";

import "../styles/Payment.css";

function Payment() {

    const navigate =
    useNavigate();

    const [paymentMethod,
    setPaymentMethod] =
    useState("UPI");

    const [formData,
    setFormData] =
    useState({

        patientName: "",

        consultation: "",

        appointmentDate: "",

        amount: "500",

        symptoms: "",

        upiId: "",

        cardNumber: "",

        cardName: "",

        expiry: "",

        cvv: "",

        bankName: ""

    });

    /* Handle Input */

    const handleChange =
    (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
            e.target.value

        });

    };

    /* Payment */

    const handlePayment =
    async () => {

        try {

            const response =
            await fetch(

                "http://localhost:5000/api/payment",

                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                        "application/json"

                    },

                    body: JSON.stringify({

                        patientName:
                        formData.patientName,

                        doctor:
                        "Dr. Sharma",

                        doctorEmail:
                        "doctor@gmail.com",

                        amount:
                        formData.amount,

                        paymentMethod:
                        paymentMethod,

                        appointmentDate:
                        formData.appointmentDate,

                        symptoms:
                        formData.symptoms

                    })

                }

            );

            const data =
            await response.json();

            if (response.ok) {

                navigate(
                    "/patient-dashboard"
                );

            } else {

                alert(
                    data.message
                );

            }

        } catch (error) {

            alert(
                "Payment Failed"
            );

        }

    };

    return (

        <div className="form-container">

            <h1>
                Online Payment
            </h1>

            {/* Patient Details */}

            <div className="payment-details">

                <input
                    type="text"
                    name="patientName"
                    placeholder="Enter Patient Name"
                    value={formData.patientName}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="consultation"
                    placeholder="Consultation Type"
                    value={formData.consultation}
                    onChange={handleChange}
                />

                <input
                    type="date"
                    name="appointmentDate"
                    value={formData.appointmentDate}
                    onChange={handleChange}
                />

                <textarea
                    name="symptoms"
                    placeholder="Enter Symptoms"
                    value={formData.symptoms}
                    onChange={handleChange}
                />

            </div>

            {/* Payment Methods */}

            <div className="payment-method">

                <h3>
                    Select Payment Method
                </h3>

                {/* UPI */}

                <div className="method-option">

                    <label>

                        UPI

                        <input
                            type="radio"
                            value="UPI"
                            checked={
                                paymentMethod === "UPI"
                            }
                            onChange={(e) =>
                                setPaymentMethod(
                                    e.target.value
                                )
                            }
                        />

                    </label>

                    {paymentMethod === "UPI" && (

                        <div className="payment-box">

                            <input
                                type="text"
                                name="upiId"
                                placeholder="Enter UPI ID"
                                value={formData.upiId}
                                onChange={handleChange}
                            />

                        </div>

                    )}

                </div>

                {/* Card */}

                <div className="method-option">

                    <label>

                        Debit / Credit Card

                        <input
                            type="radio"
                            value="Card"
                            checked={
                                paymentMethod === "Card"
                            }
                            onChange={(e) =>
                                setPaymentMethod(
                                    e.target.value
                                )
                            }
                        />

                    </label>

                    {paymentMethod === "Card" && (

                        <div className="payment-box">

                            <input
                                type="text"
                                name="cardNumber"
                                placeholder="Card Number"
                                value={formData.cardNumber}
                                onChange={handleChange}
                            />

                            <input
                                type="text"
                                name="cardName"
                                placeholder="Card Holder Name"
                                value={formData.cardName}
                                onChange={handleChange}
                            />

                            <div className="card-details">

                                <input
                                    type="text"
                                    name="expiry"
                                    placeholder="MM/YY"
                                    value={formData.expiry}
                                    onChange={handleChange}
                                />

                                <input
                                    type="password"
                                    name="cvv"
                                    placeholder="CVV"
                                    value={formData.cvv}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    )}

                </div>

                {/* Net Banking */}

                <div className="method-option">

                    <label>

                        Net Banking

                        <input
                            type="radio"
                            value="NetBanking"
                            checked={
                                paymentMethod ===
                                "NetBanking"
                            }
                            onChange={(e) =>
                                setPaymentMethod(
                                    e.target.value
                                )
                            }
                        />

                    </label>

                    {paymentMethod ===
                    "NetBanking" && (

                        <div className="payment-box">

                            <select
                                name="bankName"
                                value={formData.bankName}
                                onChange={handleChange}
                            >

                                <option value="">
                                    Select Bank
                                </option>

                                <option value="SBI">
                                    SBI
                                </option>

                                <option value="HDFC">
                                    HDFC
                                </option>

                                <option value="ICICI">
                                    ICICI
                                </option>

                                <option value="Axis">
                                    Axis Bank
                                </option>

                            </select>

                        </div>

                    )}

                </div>

            </div>

            {/* Pay Button */}

            <button
                className="book-btn"
                onClick={handlePayment}
            >

                Pay ₹{formData.amount}

            </button>

        </div>
    );
}

export default Payment;