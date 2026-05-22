const express =
require("express");

const router =
express.Router();

const nodemailer =
require("nodemailer");

const Emergency =
require("../models/Emergency");

const Doctor =
require("../models/Doctor");

require("dotenv").config();

/* =========================
   EMAIL SETUP
========================= */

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

/* =========================
   SEND EMERGENCY
========================= */

router.post(

    "/",

    async (req, res) => {

        try {

            const {

                patientName,

                patientEmail,

                department,

                severity

            } = req.body;

            /* =========================
               FIND AVAILABLE DOCTOR
            ========================== */

            let doctor =
            await Doctor.findOne({

                department:
                department,

                online: true,

                available: true

            });

            let assignedTo =
            "";

            let doctorEmail =
            "";

            /* =========================
               DOCTOR AVAILABLE
            ========================== */

            if (doctor) {

                assignedTo =
                doctor.doctorName;

                doctorEmail =
                doctor.email;

            }

            /* =========================
               NURSE ASSIGNED
            ========================== */

            else {

                assignedTo =
                "Emergency Nurse";

                doctorEmail =
                process.env.EMAIL;

            }

            /* =========================
               SAVE EMERGENCY
            ========================== */

            const emergency =
            new Emergency({

                patientName,

                patientEmail,

                department,

                severity,

                assignedTo

            });

            await emergency.save();

            /* =========================
               SEND EMAIL
            ========================== */

            await transporter.sendMail({

                from:
                process.env.EMAIL,

                to:
                `${patientEmail}, ${doctorEmail}`,

                subject:
                "Emergency Alert",

                text:
                `Emergency Alert

Patient:
${patientName}

Department:
${department}

Severity:
${severity}

Assigned To:
${assignedTo}`

            });

            /* =========================
               SUCCESS
            ========================== */

            res.json({

                message:
                `${assignedTo} Assigned`

            });

        }

        catch (error) {

            console.log(error);

            res.status(500).json({

                message:
                "Emergency Failed"

            });

        }

    }

);

module.exports =
router;