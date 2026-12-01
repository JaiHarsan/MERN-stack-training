import Student from "../model/student.js";

//Get all the students
export const getStudents = async(req,res)=>{
    const students = await Student.find();
    res.json(students);
}

//Add Students
export const addStudents = async(req,res)=>{    1
    try{
        const student = await Student.insertOne(req.body);
        res.status(201).json(student);
    }
    catch(error){
        res.status(400).json({ message : error.message})
    }
}

//Get One Student
export const getOneStudents = async(req,res)=>{
    try{
        const student = await Student.findById(req.params.id)
        if(!student){
            return res.status(404).json({
                "message" : "Student not found"
            })
        }
        res.status(201).json(student);
    }
    catch(error){
        res.status(500).json({ message : error.message})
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
