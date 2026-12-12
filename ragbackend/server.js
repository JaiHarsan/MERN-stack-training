
import "dotenv/config";

import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import documentRoutes from "./routes/documentRoutes.js";

const app = express();

// Allow local development and deployed Vercel frontend
const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

// CORS configuration
app.use(
    cors({
        origin: allowedOrigins,
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        credentials: true
    })
);

// Middleware
app.use(express.json());

// API routes
app.use("/api/documents", documentRoutes);

// Health check route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "RAG Backend is running!"
    });
});

// Render dynamically assigns the PORT
const PORT = process.env.PORT || 5000;

// Connect MongoDB and start server
connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`RAG Backend running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    });
