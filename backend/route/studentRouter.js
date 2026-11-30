import express, { Router } from "express";
import { getStudents,
        addStudents,
        updateStudents,
        deleteStudents,
        getOneStudents
} from "../controller/studentController.js";
import validateSchema from "../middleware/validateSchema.js";

const router = express.Router();
router.get("/",getStudents);
router.post("/",validateSchema,addStudents);
router.get("/:id",getOneStudents);
router.put("/:id",validateSchema,updateStudents);
router.delete("/:id",deleteStudents)


export default router;



