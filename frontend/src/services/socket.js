
import { io } from "socket.io-client";

const socket = io("https://mern-intern-1-4fw7.onrender.com", {
  withCredentials: true,
  transports: ["websocket", "polling"]
});

socket.on("connect", () => {
  console.log("Connected to server with ID:", socket.id);
});

socket.on("connect_error", (error) => {
  console.log("Connection error occurred:", error.message);
});

export default socket;
