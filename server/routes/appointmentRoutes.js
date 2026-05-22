const express = require("express");

const router = express.Router();

const Appointment =
require("../models/Appointment");

/* Save Appointment */

router.post("/", async (req, res) => {

    try {

        const appointment =
        new Appointment(req.body);

        await appointment.save();

        res.status(201).json({

            message:
            "Appointment Saved"

        });

    } catch (error) {

        res.status(500).json({

            message:
            "Server Error"

        });
    }
});

/* Get All Appointments */

router.get("/", async (req, res) => {

    try {

        const appointments =
        await Appointment.find();

        res.json(appointments);

    } catch (error) {

        res.status(500).json({

            message:
            "Error Fetching Data"

        });
    }
});

module.exports = router;