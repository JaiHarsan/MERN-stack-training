import express from "express";
import aiRateLimiter from "../middleware/aiRateLimiter.js";
import { askGemini } from "../controller/aiController.js";

const router = express.Router();

router.post("/ask",aiRateLimiter,askGemini)

router.post("/ask", askGemini);

export default router;