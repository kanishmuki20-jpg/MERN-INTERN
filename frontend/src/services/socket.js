import { io } from "socket.io-client";
const socket = io("http://localhost:5000", {
    withCredentials: true
});
socket.on("connect", () => {
    console.log("Connected to server with ID:", socket.id);
  });

  socket.on("connect_error", (error) => {
    console.log("Connection error occurred:", error.message);
  });

export default socket;