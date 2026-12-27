import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/home.jsx";
import Courses from "./pages/course.jsx";
import SignUp from "./pages/Signup.jsx";
import Contact from "./pages/Contact.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import toast, { Toaster } from 'react-hot-toast';
import { useAuth } from "./context/AuthProvider.jsx";
import PdfViewer from "./pages/PdfViewer.jsx";

const App = () => {
  const [authUser, setAuthUser]=useAuth();
  // console.log(authUser);

  return (
    <>
      <BrowserRouter>
        <div className=" bg-[#F5FFFF] text-black dark:bg-[#181818] dark:text-white">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/course" element={authUser ? <Courses /> : <Navigate to="/signup" />}/>
            <Route path="/signup" element={<SignUp  />} />
            <Route path="/contact" element={<Contact />}/>
            <Route path="/about" element={<AboutUs />} />
            <Route path="/dashboard" element={authUser?.role === "admin" ? <Dashboard /> : <Navigate to="/signup" />}/>
            <Route path="/pdf-viewer" element={<PdfViewer />} />

          </Routes>
          <Toaster />
        </div>
      </BrowserRouter>

      {/* <Login /> */}
    </>
  );
};

export default App;
