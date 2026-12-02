
import React from "react";
import {Link} from 'react-router-dom'

function Navbar(){
    return(
        <div className="bg-blue-500 text-2x1 p-4 text-white text-center">
            <h1 className="text-xl font-bold">Student Management System</h1>
            <div className="flex space-x-4">
                <Link to="/register" className = "hover:underline">Register</Link>
            </div>
        </div>

        
    )
}

export default Navbar

