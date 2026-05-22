const express =
require("express");

const mongoose =
require("mongoose");

const cors =
require("cors");

const http =
require("http");

const { Server } =
require("socket.io");

require("dotenv").config();

/* =========================
   MODELS
========================= */

const Doctor =
require("./models/Doctor");

/* =========================
   ROUTES
========================= */

const appointmentRoutes =
require("./routes/appointmentRoutes");

const paymentRoutes =
require("./routes/paymentRoutes");

const emergencyRoutes =
require("./routes/emergencyRoutes");

/* =========================
   EXPRESS APP
========================= */

const app =
express();

/* =========================
   HTTP SERVER
========================= */

const server =
http.createServer(app);

/* =========================
   SOCKET SERVER
========================= */

const io =
new Server(server, {

    cors: {

        origin:
        "http://localhost:3000",

        methods:
        ["GET", "POST"]

    }

});

/* =========================
   MIDDLEWARE
========================= */

app.use(cors());

app.use(express.json());

/* =========================
   MONGODB CONNECTION
========================= */

mongoose.connect(

    "mongodb://127.0.0.1:27017/telemedicine"

)

.then(() => {

    console.log(
        "MongoDB Connected"
    );

})

.catch((error) => {

    console.log(error);

});

/* =========================
   API ROUTES
========================= */

app.use(

    "/api/appointments",

    appointmentRoutes

);

app.use(

    "/api/payment",

    paymentRoutes

);

app.use(

    "/api/emergency",

    emergencyRoutes

);

/* =========================
   SOCKET.IO
========================= */

io.on(

    "connection",

    (socket) => {

        console.log(
            "User Connected"
        );

        /* =========================
           EMERGENCY ALERT
        ========================== */

        socket.on(

            "emergencyAlert",

            (data) => {

                io.emit(

                    "receiveEmergency",

                    data

                );

            }

        );

        /* =========================
           VIDEO CALL
        ========================== */

        socket.on(

            "callDoctor",

            (data) => {

                socket.broadcast.emit(

                    "incomingCall",

                    {

                        signal:
                        data.signalData,

                        from:
                        data.from

                    }

                );

            }

        );

        /* =========================
           ANSWER CALL
        ========================== */

        socket.on(

            "answerCall",

            (data) => {

                socket.broadcast.emit(

                    "callAccepted",

                    data.signal

                );

            }

        );

        /* =========================
           END CALL
        ========================== */

        socket.on(

            "endCall",

            () => {

                io.emit(
                    "callEnded"
                );

            }

        );

        /* =========================
           DOCTOR ONLINE
        ========================== */

        socket.on(

            "doctorOnline",

            async (doctorId) => {

                try {

                    await Doctor.findByIdAndUpdate(

                        doctorId,

                        {

                            online: true,

                            available: true

                        }

                    );

                    io.emit(

                        "doctorStatusUpdated"

                    );

                } catch (error) {

                    console.log(error);

                }

            }

        );

        /* =========================
           DOCTOR OFFLINE
        ========================== */

        socket.on(

            "doctorOffline",

            async (doctorId) => {

                try {

                    await Doctor.findByIdAndUpdate(

                        doctorId,

                        {

                            online: false,

                            available: false

                        }

                    );

                    io.emit(

                        "doctorStatusUpdated"

                    );

                } catch (error) {

                    console.log(error);

                }

            }

        );

        /* =========================
           DOCTOR BUSY
        ========================== */

        socket.on(

            "doctorBusy",

            async (doctorId) => {

                try {

                    await Doctor.findByIdAndUpdate(

                        doctorId,

                        {

                            available: false

                        }

                    );

                    io.emit(

                        "doctorStatusUpdated"

                    );

                } catch (error) {

                    console.log(error);

                }

            }

        );

        /* =========================
           DOCTOR FREE
        ========================== */

        socket.on(

            "doctorFree",

            async (doctorId) => {

                try {

                    await Doctor.findByIdAndUpdate(

                        doctorId,

                        {

                            available: true

                        }

                    );

                    io.emit(

                        "doctorStatusUpdated"

                    );

                } catch (error) {

                    console.log(error);

                }

            }

        );

        /* =========================
           DISCONNECT
        ========================== */

        socket.on(

            "disconnect",

            () => {

                console.log(
                    "User Disconnected"
                );

            }

        );

    }

);

/* =========================
   START SERVER
========================= */

const PORT =
5000;

server.listen(

    PORT,

    () => {

        console.log(

            `Server Running on Port ${PORT}`

        );

    }

);