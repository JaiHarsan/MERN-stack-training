
import Student from "../model/student.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";
import bcrypt from "bcryptjs";

// Get all students
export const getStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add students
export const addStudents = async (req, res) => {
    try {
        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const uploadResult = await uploadToCloudinary(req.file.buffer);

            imageUrl = uploadResult.secure_url;
            imagePublicId = uploadResult.public_id;
        }

        const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            imageUrl: imageUrl,
            imagePublicId: imagePublicId
        });

        if (!student) {
            return res.status(400).json({
                message: "Failed to create student"
            });
        }

        return res.status(201).json({
            message: "Student created successfully",
            data: student
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Get one student
export const getOneStudents = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json(student);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Update student
export const updateStudents = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json(student);
    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};

// Delete student
export const deleteStudents = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json({
            message: "Deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Register student
export const registrationStudent = async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            password: hashedPassword,
            role: "student"
        });

        return res.status(201).json({
            message: "Registration successful"
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
