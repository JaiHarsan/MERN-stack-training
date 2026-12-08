
import express from "express";

import {
    getStudents,
    addStudents,
    updateStudents,
    deleteStudents,
    getOneStudents,
    registrationStudent,
    loginStudent
} from "../controller/studentController.js";

import upload from "../middleware/upload.js";
import validateSchema from "../middleware/validateSchema.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { getProfile } from "../controller/studentController.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// router.get("/", getStudents);

// router.post(
//     "/",
//     upload.single("file"),
//     validateSchema,
//     addStudents
// );

router.post("/",addStudents);

router.get("/",getStudents);

// // router.post("/",authMiddleware,roleMiddleware("admin"),addStudents)

// // router.get("/",authMiddleware,roleMiddleware("admin","student"),getStudents)

// // router.put("/",authMiddleware,roleMiddleware("admin"),updateStudents)

// // router.delete("/",authMiddleware,roleMiddleware("admin"),deleteStudents)

// router.post("/register", registrationStudent);

// router.post("/login",loginStudent);

// router.get("/profile", authMiddleware , getProfile)

// router.post("/upload", upload.single("file"), (req, res) => {
//     if (!req.file) {
//         return res.status(400).json({
//             message: "No file uploaded"
//         });
//     }

//     return res.status(200).json({
//         message: "File uploaded successfully",
//         file: req.file
//     });
// });

router.get("/:id", getOneStudents);

router.put("/:id", updateStudents);

router.delete("/:id", deleteStudents);



export default router;




// import express, { Router } from "express";
// import { getStudents,
//         addStudents,
//         updateStudents,
//         deleteStudents,
//         getOneStudents
// } from "../controller/studentController.js";
// import upload from "../middleware/upload.js";
// import validateSchema from "../middleware/validateSchema.js";
// import uploadToCloudinary from "../utils/uploadToCloudinary.js";
// import cloudinary from "../config/cloudinary.js";
// import  registrationStudent  from "../controller/studentController.js";


// const router = express.Router();
// router.get("/",getStudents);
// router.post("/",upload.single("file"),validateSchema,addStudents);
// router.get("/:id",getOneStudents);
// router.put("/:id",validateSchema,updateStudents);
// router.delete("/:id",deleteStudents)
// router.post("/upload",upload.single("file"),(req,res)=>{
//         if(!req.file){
//                 return res.status(400).json({ message : "No file uploaded"})
//         }
//         else{
//                 return res.status(200).json({ message : "File uploaded successfully", file : req.file})
//         }
// })
// router.post("/register",registerStudent)


// export default router;



