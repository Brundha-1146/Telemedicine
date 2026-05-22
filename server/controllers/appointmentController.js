const Appointment = require("../models/Appointment");

exports.bookAppointment = async (req, res) => {

    try {

        const appointment = new Appointment(req.body);

        await appointment.save();

        res.json({
            message: "Appointment Booked",
            appointment
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
