import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import Sidebar from "./component/Sidebar";
import Footer from "./component/Footer";
import DashBoard from "./pages/DashBoard";
import Login from "./pages/Login";
import About from "./component/About";
import Student from "./component/Student";
import Settings from "./component/Settings";
import Crash from "./component/Crash";
import Register from "./pages/Registration";
import AIAssistant from "./component/AIAssistant";
import { ToastProvider } from "./component/ToastProvider";

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar onMenuClick={() => setMobileMenuOpen(true)} />

        <div className="flex flex-1 min-h-0">
          <Sidebar
            isOpen={mobileMenuOpen}
            onClose={() => setMobileMenuOpen(false)}
          />

          <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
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
          </main>
        </div>

        <Footer />
      </div>
    </ToastProvider>
  );
};

export default App;
