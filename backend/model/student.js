import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name : {
        type : String,
        require : true,
        trim : true
    },
    email : {
        type : String,
        require : true,
        unique : true,
        trim : true,
        lowercase : true
    },
    department : {
        type : String,
        require : true,
        trim : true,
    },
    age : {
        type : Number,
        require : true,
        min : 18,
        max : 60,
    },
    imageUrl : {
        type : String,
        default : ""
    },
    imagePublicId : {
        type : String,
        default : ""
    }
})

const Student = mongoose.model("Student",studentSchema);
export default Student;