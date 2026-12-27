import React from "react";
import Navbar from "../layouts/Navbar.jsx";
import Banner from "../components/Banner.jsx";
import Freebook from "../components/Freebook.jsx";
import Footer from "../layouts/Footer.jsx";

const home = () => {
  return (
    <>
      <Navbar />
      <Banner />
      <Freebook />
      <Footer />
    </>
  );
};

export default home;
