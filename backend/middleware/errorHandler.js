

const errorHandler = (error,req,res,next) => {     //next - it is used to move to middleware
  console.log(error.message);

  const statusCode = error.message || 500;
  res.status(statusCode).json({
    "message" : error.message || "Internal server error",
    "success" : false
  })
}



export default errorHandler

