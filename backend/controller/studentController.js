
import Student from "../model/student.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";
import bcrypt from "bcryptjs"


//Get all the students
export const getStudents = async(req,res)=>{
    const students = await Student.find();
    res.json(students);
}  

//Add Students
//To store the file url in mongoDB
export const addStudents = async(req,res)=>{    1
    try{
        let imageUrl = "";
        let imagePublicId = "";

        if(req.file){
            const res = await uploadToCloudinary(req.file.buffer);
            imageUrl = res.secure_url;
            imagePublicId = res.public_id;
        }
        const student = await Student.create({
            name : req.body.name,
            email : req.body.email,
            department : req.body.department,
            age : req.body.age,
            imageUrl : imageUrl,
            imagePublicId : imagePublicId
        })
        if(!student){
            return result.status(400).json({
                message : "Failed to create student"
            })
        }
        else{
            return result.status(201).json({
                message : "Student created successfully"
            })
        }
    }
    catch(error){
        result.status(500).json({ message : error.message})
    }
}

//Get One Student
export const getOneStudents = async(req,res)=>{
    try{
        const student = await Student.findById(req.params.id)
        if(!student){
            return result.status(404).json({
                "message" : "Student not found"
            })
        }
        result.status(201).json(student);
    }
    catch(error){
        result.status(500).json({ message : error.message})
    }
}

//Update student
export const updateStudents = async(req,res)=>{
    try{
        const student = await Student.findByIdAndUpdate(req.params.id,req.body,{ new : true , runValidator : true})
        if(!student){
            return res.status(404).json({
                "message" : "Student not found"
            })
        }
        res.status(201).json(student)
    }
    catch(error){
        res.status(400).json({ message : error.message })
    }
}


//Delete Student
export const deleteStudents = async(req,res)=>{
    const student = await Student.findByIdAndDelete(req.params.id)
    if(!student){
        return res.status(404).json({
            "message" : "Student not found"
        })
    }
    res.status(200).json({
        "message" : "Deleted successfully"
    })
}

//Register Student
export const registrationStudent = async (req,res) => {
    try{
        const hashedPassword = await bcrypt.hash(req.body.password, 10)

        //save student in mongodb
        const student = await Student.create({
            name : req.body.name,
            email : req.body.email,
            department : req.body.department,
            age : req.body.age,
            password : hashedPassword,
            role : "student"
        })

        res.status(201).json({
            message : "Registration successful"
        })
    }
    catch(error){
        res.status(500).json({ message : error.message})
    }
}

export default studentController