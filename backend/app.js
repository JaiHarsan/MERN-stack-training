import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js"
import cookieParser from "cookie-parser";
import aiRouter from "./route/aiRouter.js";
import cors from "cors";
const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
//send the response in json format   and read json data from request body
app.use(express.json());

//Read cookie
app.use(cookieParser());

//Adding security header
app.use(helmet());

app.use("/ask", aiRouter);
app.use("/api/students",studentRouter);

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




