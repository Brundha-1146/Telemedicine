const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name: String,

    email: String,

    password: String,

    role: {
        type: String,
        enum: ["patient", "doctor", "nurse"]
    },
    available: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model(
    "User",
    userSchema
);