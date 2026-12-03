// authentication middleware checks whether the user has a valid JWT token

import { JsonWebTokenError } from "jsonwebtoken";

const authMiddleware = (req,res,next) => {

    //Get token from cookie
    const token = req.cookies.token
    if(!token){
        return res.status(401).json({
            message : "Please login first"
        })
    }

    try{
        //verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        //Store student information
        req.user = decoded;

        next();
    }
    catch(error){
        res.status(404).json({
            message : "Invalid token"
        })
    }
}

export default authMiddleware