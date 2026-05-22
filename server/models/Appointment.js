const mongoose = require("mongoose");

/* Appointment Schema */

const appointmentSchema =
new mongoose.Schema(

    {

        patientName: {

            type: String,

            required: true

        },

        email: {

            type: String,

            required: true

        },

        phone: {

            type: String,

            required: true

        },

        doctor: {

            type: String,

            required: true

        },

        department: {

            type: String,

            required: true

        },

        appointmentDate: {

            type: String,

            required: true

        },

        appointmentTime: {

            type: String,

            required: true

        },

        gender: {

            type: String,

            required: true

        },

        address: {

            type: String,

            required: true

        },

        symptoms: {

            type: String,

            required: true

        },

        paymentStatus: {

            type: String,

            default: "Pending"

        },

        appointmentStatus: {

            type: String,

            default: "Waiting"

        },

        createdAt: {

            type: Date,

            default: Date.now

        }

    }

);

/* Export Model */

module.exports =
mongoose.model(

    "Appointment",

    appointmentSchema

);