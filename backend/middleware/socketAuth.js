
import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    try {
        const cookieHeader = socket.handshake.headers.cookie || "";

        console.log("Socket authentication started");
        console.log("Cookie received:", cookieHeader ? "Yes" : "No");

        const tokenCookie = cookieHeader
            .split(";")
            .find((item) => item.trim().startsWith("token="));

        if (!tokenCookie) {
            console.log("Token cookie not found");
            return next(new Error("Authentication required"));
        }

        const token = tokenCookie.trim().split("=").slice(1).join("=");

        console.log("Token received:", token ? "Yes" : "No");

        const decoded = jwt.verify(
            decodeURIComponent(token),
            process.env.JWT_SECRET
        );

        socket.user = decoded;

        console.log("JWT verified successfully");

        next();

    } catch (error) {
        console.error("Socket authentication error:", error.message);
        next(new Error("Invalid or expired token"));
    }
};

export default socketAuth;
