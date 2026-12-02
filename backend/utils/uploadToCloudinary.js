import { Readable } from "stream";
import cloudinary from "../config/cloudinary.js";
import upload from "../middleware/upload.js";

export const uploadToCloudinary = (buffer)=>{
    return new Promise((resolve,reject) =>{
        const uploadStream = cloudinary.uploader.upload_stream(
            {folder : "student-image"},
            ( error,result )=>{
                if(error){
                    reject(error);
                }
                else{
                    resolve(result)
                }
            }
        )
        Readable.from(buffer).pipe(uploadStream);   //Add to the cloudinary if the image or file correct
    })
}

export default uploadToCloudinary