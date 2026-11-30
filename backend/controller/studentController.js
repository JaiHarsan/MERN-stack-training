import student from "../model/student.js";

//Get all the students
export const getStudents = async(req,res)=>{
    const students = await student.find();
    res.json(students);
}

//Add Students
export const addStudents = async(req,res)=>{
    const student = await student.insertOne(req.body);
    res.status(201).json(student);
}

//Get One Student
export const getOneStudents = async(req,res)=>{
    const student = await student.findById(req.params.id)
    if(!student){
        return res.status(404).json({
            "message" : "Student not found"
        })
    }
    res.status(201).json(student);
}

//Update student
export const updateStudent = async(req,res)=>{
    const student = await student.findByIdAndUpdate(req.params.id,req.body)
    if(!student){
        return res.status(404).json({
            "message" : "Student not found"
        })
    }
    res.status(201).json(student)
}

//Delete Student
export const deleteStudent = async(req,res)=>{
    const student = await student.findByIdAndDelete(req.params.id)
    if(!student){
        return res.status(404).json({
            "message" : "Student not found"
        })
    }
    res.status(200).json({
        "message" : "Deleted successfully"
    })
}
