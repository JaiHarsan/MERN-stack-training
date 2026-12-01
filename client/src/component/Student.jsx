
import axios from 'axios'
import React,{useState , useEffect} from 'react'
import {
    getStudents,
    addStudents,
    updateStudents,
    deleteStudents
} from "../services/StudentApi";

function Student(){
  const[students,setStudents] = useState([]);
  const[formData,setFormData] = useState({
    name : "",
    email : "",
    department : "",
    age : ""
  });
  const[editId, setEditId] = useState(null);
  

  //GET - Fetch all Students
  const fetchStudents = async () => {
    try{
      const data = await getStudents();
      setStudents(data);
    }
    catch(error){
      console.log("Error fetching students: ",error)
    }
  }

  useEffect(()=>{
    fetchStudents();
  },[]);

  //Handle input changes
  const handleChange = (e) =>{
    setFormData({
      ...formData,
      [e.target.name] : e.target.value
    })
  }

  //POST
  //PUT
  const handleSubmit = async (e) =>{
    e.preventDefault();

    try{
      const studentData = {
        ...formData,
        age : Number(formData.age)
      }
      if(editId){
        await updateStudents(editId,studentData)
        alert("Student updated successfully")
      }
      else{
        await addStudents(studentData)
        alert("Student added successfully")
      }

      setFormData({
        name : "",
        email : "",
        department : "",
        age : ""
      })

      setEditId(null)
      fetchStudents()
    }
    catch(error){
      console.log(error)
      alert(error.response?.data?.message || "Something went wrong")
    }
  }

  //Cancel Edit
  const handleCancel = () =>{
    setEditId(null)

    setFormData({
      name : "",
      email : "",
      department : "",
      age : ""
    })
  }

  //Edit Student
  const handleEdit = (student)=>{
    setFormData({
      name : student.name,
      email : student.email,
      department : student.department,
      age : student.age
    })
    setEditId(student._id)
  }

  //Delete Student
  const handleDelete = async (id)=>{
    try{
      await deleteStudents(id)
      alert("Student deleted Successfully")
      fetchStudents();
    }
    catch(error){
      console.log(error)
      alert("Error Deleting student")
    }
  }


  return(
    <div style={{padding : "30px"}}>
      <h1>Student Management System</h1>

      <h2>
        {editId ? "Update Student" : "Add Student"}
      </h2>

      <form onSubmit = {handleSubmit}>
          <input
            type = "text"
            name = "name"
            placeholder = "Enter Name"
            value = {formData.name}
            onChange = {handleChange}
            required
          />

          <br></br>

          <input
            type = "email"
            name = "email"
            placeholder = "Enter Email"
            value = {formData.email}
            onChange = {handleChange}
            required
          />

          <br></br>

          <input
            type = "text"
            name = "department"
            placeholder = "Enter department"
            value = {formData.department}
            onChange = {handleChange}
            required
          />

          <br></br>

          <input
            type = "number"
            name = "age"
            placeholder = "Enter age"
            value = {formData.age}
            onChange = {handleChange}
            min = "18"
            max = "50"
            required
          />

          <br></br>

          <button type = "submit">
            {editId ? "Update Student" : "Add Student"}
          </button>

          {editId && (
            <button type="button" onClick = {handleCancel}>
                Cancel
            </button>
          )}

      </form>

      <hr/>
      <h2>Student List</h2>

      <table border="1" cellPadding="10">
          <thead>
            <tr>
              <td>Name</td>
              <td>Email</td>
              <td>Department</td>
              <td>Age</td>
              <td>Action</td>
            </tr>
          </thead>
          <tbody>
            {students.map((student) =>{
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.department}</td>
                <td>{student.age}</td>
                <td>
                  <button onClick={()=> handleEdit(student)}>Edit</button>
                  <button onClick={()=> handleDelete(student._id)}>Delete</button>
                </td>
              </tr>
            })}
          </tbody>
      </table>
    </div>
  )

}

export default Student









// const allowedDomain = "https://jsonplaceholder.typicode.com"

// const api = axios.create({
//   baseURL : allowedDomain
// })

// // Domain whitelisting
// api.interceptors.request.use((config)=>{
//   const url = new URL(config.url,config.baseURL)

//   if(url.origin !== allowedDomain){
//     throw new Error("Request to unallowed domain")
//   }
//   return config;
// })


// const Student = () =>{
//   const[student,setStudent]= useState([])
//   const[name,setName] = useState("")
//   const[email,setEmail] = useState("")

//   const getstudent = async()=>{
//     try{
//       const response = await api.get("/users");
//       setStudent(response.data)
//     }
//     catch{
//       console.error("Error fetching students : ",error)
//     }
//   }
//   // Add Students
//   const addstudents = async()=>{
//     try{
//       const response = await api.post("/users",{name:name ,email:email
//       });
//       setStudent([...student,response.data]);
//       setName("");
//       setEmail("")
//     }
//     catch(error){
//       console.error("Error adding student : ",error)
//     }
//   }
//   // Edit Student


//   const updatestudent = async(id,updatedData)=>{
//     try{
//       const response = await api.put('/users/${id}',updatedData);
//       const updatedStudents = student.map((student)=>
//       student.id === id ? response.data : student);
//       setStudent(updatedStudents);
//     }
//     catch(error){
//       console.log("Error updating student : ",error)
//     }
//   }



//   return(
//     <div>
//       {/* Read and fetch the data */}
//       <p>Students data</p>
//       <button onClick={getstudent}>Get Students</button>
//       <br/>
//       <br/>

//       {/* Adding name */}
//       <input type="text"  placeholder="Enter the Name : " value={name} 
//       onChange={(e)=>setName(e.target.value)}/>
//       <br/>
//       <br/>

//       {/* Adding Email */}
//       <input type="text" placeholder="Enter the Email : " value={email}
//       onChange={(e)=>setEmail(e.target.value)}/>
//       <br/>
//       <br/>

//       <button onClick={addstudents}>Add Students</button>

//       <br/>
//       <br/>
//       <ul>
//         {student.map((student)=>(
//           <li key = {student.id}>{student.id}-{student.name}-{student.email}
//           <br/>
//           <button onClick={()=>setName(student.name) & setEmail(student.email)}>Edit</button>
//           <br/>
//             <button onClick={()=>updatestudent(student.id)}>Update</button>
          
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }



