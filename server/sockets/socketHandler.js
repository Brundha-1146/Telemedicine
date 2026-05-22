const socketHandler = (io) => {

    io.on("connection", (socket) => {

        console.log("User Connected");

        socket.on("emergencyAlert", (data) => {

            console.log(data);

            io.emit("receiveEmergency", data);
        });

        socket.on("disconnect", () => {

            console.log("User Disconnected");
        });
    });
};

module.exports = socketHandler;