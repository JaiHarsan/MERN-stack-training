
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <div className="bg-blue-500 text-white p-4 relative">

            <h1 className="text-xl font-bold text-center">
                Student Management System
            </h1>

            <div className="absolute right-6 top-1/2 -translate-y-1/2 flex gap-6">

                <Link to="/register" className="hover:underline">
                    Register
                </Link>

                <Link to="/ai" className="hover:underline">
                    AI Assistant
                </Link>

            </div>

        </div>
    );
}

export default Navbar;
