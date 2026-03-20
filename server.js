const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {

    socket.on("joinRoom", (room) => {
        socket.join(room);
        console.log("User joined:", room);
    });

    socket.on("sendMessage", (msg) => {
        console.log("Message:", msg);
        io.to(msg.room).emit("receiveMessage", msg);
    });

});

server.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});