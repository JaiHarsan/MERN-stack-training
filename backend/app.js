import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

//send the response in json format   and read json data from request body
app.use(express.json());
//Adding security header
app.use(helmet());

//simple api route
app.get("/api/student",(req,res)=>{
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




