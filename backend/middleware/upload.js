import path from "path";
import multer from "multer";


// const storage = multer.diskStorage({
//     destination : 'uploads/',
//     filename : (req,file,cb)=>{                    //CB - call back [accept or reject]
//         cb(null,Date.now() + '-' + file.originalname);
//     }
// })

const storage = multer.memoryStorage();    //to store in local server ,it will store tempa

const fileFilter = (req,file,cb)=>{
    const allowed = [".jpeg" , ".png" , ".gif" , ".jpg" , ".pdf"]
    if(allowed.includes(path.extname(file.originalname).toLowerCase())){
        cb(null,true);
    }
    else{
        cb(new Error("Invalid file type"), false)
    }
}


const upload = multer(
    {
        storage : storage,
        fileFilter : fileFilter,
        limits: { fileSize: 2 * 1024 * 1024 }
    }
)


export default upload