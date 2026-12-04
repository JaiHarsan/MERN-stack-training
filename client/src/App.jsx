
import React from 'react'
import Navbar from './component/Navbar'
import Sidebar from './component/Sidebar'
import Footer from './component/Footer'
import DashBoard from './pages/DashBoard'
import Login from "./pages/Login"
import Counter from './component/Counter'
import UserInput from "./component/UserInput";
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import About from './component/About'
import Student from './component/Student'
import Settings from './component/Settings'
import Crash from './component/Crash'
import Register from './pages/Registration'
import AIAssistant from './component/AIAssistant'

const App = () => {

    return (
        <div>
            <Navbar />

            <div className="flex">
                <Sidebar />

                <Routes>
                    <Route path="/" element={<DashBoard />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/student" element={<Student />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/crash" element={<Crash />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Gemini AI Assistant */}
                    <Route path="/ai" element={<AIAssistant />} />

                </Routes>
            </div>

            <Footer />
        </div>
    )
}

export default App
