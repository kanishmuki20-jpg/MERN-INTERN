
import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    const cookie = socket.handshake.headers.cookie || "";

    const cookieToken = cookie
        .split(";")
        .find((item) => item.trim().startsWith("token="))
        ?.split("=")[1];

    const token = socket.handshake.auth?.token || cookieToken;

    if (!token) {
        return next(new Error("Authentication error"));
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return next(new Error("Authentication error"));
        }

        socket.user = decoded;
        next();
    });
};

export default socketAuth;
