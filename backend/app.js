
import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cookieParser from "cookie-parser";
import aiRouter from "./route/aiRouter.js";
import cors from "cors";

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Read JSON request body
app.use(express.json());

// Read cookies
app.use(cookieParser());

// Security headers
app.use(helmet());

// API routes
app.use("/ask", aiRouter);
app.use("/api/students", studentRouter);

// Simple API route
app.get("/api/student", (req, res) => {
    res.json({
        message: "student api routes"
    });
});

// Error handling test
app.get("/api/test", (req, res, next) => {
    next(new Error("demo error"));
});

// Error Handler
app.use(errorHandler);

export default app;
