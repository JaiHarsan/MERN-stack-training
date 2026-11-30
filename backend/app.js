import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js"
const app = express();

//send the response in json format   and read json data from request body
app.use(express.json());
//Adding security header
app.use(helmet());

app.get("/api/student",studentRouter);
//simple api route
app.get("/api/students",(req,res)=>{
    res.json({
        "message":"student api routes"
    })
})

//Error Handling
app.get("/api/test",(req,res,next)=>{
    next(new Error("demo error"))
})

app.use(errorHandler)
export default app;




