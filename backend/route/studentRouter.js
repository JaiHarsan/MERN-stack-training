
import express from "express";

import {
    getStudents,
    addStudents,
    updateStudents,
    deleteStudents,
    getOneStudents,
    registrationStudent,
    loginStudent,
    getProfile
} from "../controller/studentController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// GET - Fetch all students
router.get("/", getStudents);

// POST - Add student
router.post("/", addStudents);

// POST - Register student
router.post("/register", registrationStudent);

// POST - Login student
router.post("/login", loginStudent);

// GET - Get student profile
router.get("/profile", authMiddleware, getProfile);

// GET - Fetch one student
router.get("/:id", getOneStudents);

// PUT - Update student
router.put("/:id", updateStudents);

// DELETE - Delete student
router.delete("/:id", deleteStudents);

export default router;
