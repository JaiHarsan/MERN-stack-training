// import { useState } from "react"
// import { loginStudent } from ""


// function Login(){
//   const[email,setEmail] = useState("");
//   const[password,setPassword] = useState("")

//   const handleLogin = async (e)=>{
//     e.preventDefault();

//     try{
//       const response = await loginStudent({email : email , password : password})
//       alert(response.message);
//     }
//     catch(error){
//       alert(error.response?.data?.message || error.message)
//     }
//   }

//   return(
//     <form onSubmit={handleLogin}>
//       <h2>Student Login</h2>

//       <input
//         type = "email" placeholder="Enter the Email" value =  {email} onChange={(e)=>setEmail(e.target.value)}
//       />

//       <input
//         type = "password" placeholder="Enter the Password" value = {password} onChange={(e)=>setPassword(e.target.value)}
//       />

//       <button type="Submit">Login</button>
//       <br/>
      

//     </form>
//   )
// }