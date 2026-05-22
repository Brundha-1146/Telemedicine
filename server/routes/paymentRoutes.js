const express =
require("express");

const router =
express.Router();

const nodemailer =
require("nodemailer");

const Payment =
require("../models/Payment");

require("dotenv").config();

/* Email Setup */

const transporter =
nodemailer.createTransport({

    service: "gmail",

    auth: {

        user:
        process.env.EMAIL,

        pass:
        process.env.APP_PASSWORD

    }

});

/* Payment API */

router.post(

    "/",

    async (req, res) => {

        try {

            const {

                patientName,

                doctor,

                doctorEmail,

                amount,

                paymentMethod,

                appointmentDate,

                symptoms

            } = req.body;

            /* Save Payment */

            const payment =
            new Payment({

                patientName,

                doctor,

                doctorEmail,

                amount,

                paymentMethod,

                appointmentDate,

                status:
                "Paid"

            });

            await payment.save();

            /* Transaction Details */

            const transactionId =
            "TXN" + Date.now();

            const paymentTime =
            new Date()
            .toLocaleString();

            /* Send Email */

            await transporter.sendMail({

                from:
                process.env.EMAIL,

                to:
                doctorEmail,

                subject:
                "Telemedicine Payment Receipt",

                text: `

==================================

      TELEMEDICINE HOSPITAL

==================================

Payment Successfully Received

Transaction ID:
${transactionId}

Patient Name:
${patientName}

Doctor:
${doctor}

Amount Paid:
₹${amount}

Payment Method:
${paymentMethod}

Appointment Date:
${appointmentDate}

Symptoms:
${symptoms}

Payment Time:
${paymentTime}

Hospital:
Telemedicine Smart Hospital

Status:
SUCCESS

==================================

Patient consultation payment
has been completed successfully.

==================================

`

            });

            res.json({

                message:
                "Payment Success"

            });

        } catch (error) {

            console.log(error);

            res.status(500).json({

                message:
                error.message

            });

        }

    }

);

module.exports = router;