
import Student from "../model/student.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";
import bcrypt from "bcryptjs";
import { JsonWebTokenError } from "jsonwebtoken";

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
        console.log("METHOD:", req.method);
        console.log("URL:", req.originalUrl);
        console.log("HEADERS:", req.headers["content-type"]);
        console.log("BODY:", req.body);

        if (!req.body) {
            return res.status(400).json({
                message: "Request body is undefined"
            });
        }

        const { name, email, department, age, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name,
            email,
            department,
            age,
            password: hashedPassword,
            role: "student"
        });

        return res.status(201).json({
            message: "Registration successful",
            data: student
        });

    } catch (error) {
        console.log("ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};

//login Student 
export const loginStudent = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // Find student using email
        const student = await Student.findOne({ email });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        // Compare entered password with hashed password
        const isMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        //Create JWT tokens
        const token = jwt.sign(
            {id : student_id},
            {name : student.name}.
            process.env.JWT_SECRET,
            {expiresIn : "1d"}
        )

        //Store token in httpOnly cookie
        res.cookie("token",token,{
            httpOnly : true,
            secure : process.env.NODE_ENV === "production",
            sameSite : "lax",
            maxAge : 24 * 60 * 60 * 1000
        })




        return res.status(200).json({
            message: "Login successful",
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                department: student.department,
                role: student.role
            }
            
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

//Get student profile
export const getProfile = async(req,res) => {
    try{
        const student = await Student.findById(req.user.id).select("-password")

        res.json({ success : true , student})
    }
    catch(error){
        res.status(404).json({ message : error.message})
    }
}