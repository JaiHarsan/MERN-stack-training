import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/students`;

// GET - Students
export const getStudents = async ()=>{
    const response = await axios.get(API_URL);
    return response.data;
}

// POST - ADD students
export const addStudents = async (student)=>{
    const response = await axios.post(API_URL,student,{ withCredentials: true });
    return response.data;
}

//PUT - Update students
export const updateStudents = async (id, student) => {
    const response = await axios.put(`${API_URL}/${id}`, student,{ withCredentials: true });
    return response.data;
};

//DELETE - Delete Students
export const deleteStudents = async (id)=>{
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
}

//Register Student
// Register Student
export const registerStudent = async (student) => {
    const response = await axios.post(
        `${API_URL}/register`,
        student,{ withCredentials: true }
    );

    return response.data;
};

//Login Student
// Login Student
export const loginStudent = async (student) => {
    const response = await axios.post(
        `${API_URL}/login`,
        student,
        { withCredentials: true }
    );

    return response.data;
};

//Get student profile
export const getProfile = async () => {
    const response = await axios.get(`${API_URL}/profile`,{ withCredentials : true})
    return response.data
}


