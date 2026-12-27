import React from "react";
import Navbar from "../layouts/Navbar";
import CourseSec from "../components/CourseSec.jsx";
import Footer from "../layouts/Footer";
function Courses() {
  return (
    <>
      <Navbar />
      <div className=" min-h-screen">
        <CourseSec/>
      </div>
      <Footer />
    </>
  );
}

export default Courses;
