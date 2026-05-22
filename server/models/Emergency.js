const mongoose =
require("mongoose");

const emergencySchema =
new mongoose.Schema({

    patientName: String,

    department: String,

    severity: String,

    assignedDoctor: String,

    status: {

        type: String,

        default: "Pending"

    }

});

module.exports =
mongoose.model(

    "Emergency",

    emergencySchema

);