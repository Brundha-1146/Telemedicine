const mongoose =
require("mongoose");

const doctorSchema =
new mongoose.Schema({

    doctorName: String,

    department: String,

    email: String,

    available: {

        type: Boolean,

        default: false

    },

    online: {

        type: Boolean,

        default: false

    },

    currentPatients: {

        type: Number,

        default: 0

    }

});

module.exports =
mongoose.model(

    "Doctor",

    doctorSchema

);