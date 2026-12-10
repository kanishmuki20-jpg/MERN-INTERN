
import { createServer } from "http";
import { Server } from "socket.io";

import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";
const PORT = process.env.PORT || 5000;

const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: [
         process.env.CLIENT_URL,
        ],
        credentials: true
    }
});

io.use(socketAuth);

io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("A user disconnected:", socket.id);
    });
});

const startServer = async () => {
    try {
        await connectDB();

        server.listen(PORT,"0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Server startup failed:", error.message);
    }
};

startServer();
