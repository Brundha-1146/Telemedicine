const mongoose =
require("mongoose");

const paymentSchema =
new mongoose.Schema({

    patientName: String,

    doctor: String,

    doctorEmail: String,

    amount: String,

    paymentMethod: String,

    appointmentDate: String,

    status: String

});

module.exports =
mongoose.model(

    "Payment",

    paymentSchema

);