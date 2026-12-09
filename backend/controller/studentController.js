
import Student from "../model/student.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

// Get all students
export const getStudents = async (req, res) => {
    try {
        const students = await Student.find();
        //Audit log
        logger.info("All students fetched")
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
            password : await bcrypt.hash(req.body.password,10),
            imageUrl: imageUrl,
            imagePublicId: imagePublicId
        });

        logger.info("Student added" , {
            studentId : student._id
        })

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
        logger.error("Error adding student",{
            error : error.message,
            email : req.body.email
        })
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
        //Audit log
        logger.info("Student Updated" , {
            studentId : student._id
        })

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
        //Audit log
        logger.info("Student deleted" , {
            studentId : student._id
        })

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

        //Audit log
        logger.info("Student Registered" , {
            studentId : student._id
        })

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

        // 1. Get email and password
        const { email, password } = req.body;

        // 2. Validate input
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // 3. Find student in MongoDB
        const student = await Student.findOne({
            email: email.toLowerCase().trim()
        });

        if (!student) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // 4. Compare password with hashed password
        const isMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        //Record successful login
        logger.info("Student logged in " , {
            studentId : student._id,
            email : student.email
        })

        // 5. Generate JWT token
        const token = jwt.sign(
            {
                id: student._id,
                name: student.name,
                role : student.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // 6. Store JWT in HTTP-only cookie
        res.cookie("token", token, {
            httpOnly: true,       //don't change by using javascript
            secure: true,
            sameSite: "none",
            maxAge: 24 * 60 * 60 * 1000,
            path: "/"
        });

        // 7. Send success response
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

        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Internal server error"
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