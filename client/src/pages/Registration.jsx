import {useState} from "react"
import {registerStudent} from "../services/studentApi"
import { Button } from "@base-ui/react"

function Register(){

    const [form,setForm] = useState({name:"",email:"",department:"",age:"",password:""})
    const handleChange = (e)=>{
        setForm({...form,[e.target.name]:e.target.value})}
    const handleSubmit = async (e)=>{
        e.preventDefault()
        try{
            await registerStudent(form)
            console.log("Student registeration successfully")}
        catch(error){console.error("Error in registeration",error)}}
    return(
        <div>
            <h2> Student Registration </h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Name" onChange={handleChange} required/>
                <input type="email" placeholder="Email" onChange={handleChange} required/>
                <input type="text" placeholder="Department" onChange={handleChange} required/>
                <input type="number" placeholder="Age" onChange={handleChange} required/>
                <input type="password" placeholder="Password" onChange={handleChange} required/>
                <Button variant="primary" type="submit">Register</Button>
            </form>
        </div>
    )
}
export default Register