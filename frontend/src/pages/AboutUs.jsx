import React from "react";
import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";
import Members from"../../public/member.json"
import {FaGithub, FaLinkedinIn } from "react-icons/fa";

const AboutUs = () => {
  return (
    <>
      <Navbar />

      <div className="w-full px-10 md:px-20 py-8 mt-10 md:mt-16 lg:mt-16 ">
        <h1 className="text-2xl md:text-[26px] lg:text-4xl font-bold mb-4 md:mb-6 lg:mb-8">
          About Satpi Crew's
          <span className="text-[#FB635D]"> BookHUB...</span>
        </h1>
        <div className="space-y-2  md:space-y-4 ">
          <p className="text-center text-sm md:text-base lg:text-xl">
            The "Satpi Crew" presents "The BookHUB," a college project designed
            to democratize access to literature. This platform aims to provide a
            comprehensive online repository for diverse books.
          </p>
          <p className="text-center text-sm md:text-base lg:text-xl">
            Our vision for BookHUB is to create a user-friendly interface that
            simplifies book discovery and acquisition. We strive to offer a wide
            range of genres and formats, catering to varied reading preferences
            within our community and beyond.
          </p>
          <p className="text-center text-sm md:text-base lg:text-xl">
            BookHUB's core functionality focuses on streamlined search and
            retrieval, allowing users to easily find desired titles. We've
            prioritized a clean, intuitive design to enhance the overall user
            experience, making book access straightforward.
          </p>
          <p className="text-center text-sm md:text-base lg:text-xl">
            We believe BookHUB will significantly contribute to fostering a
            culture of reading and knowledge sharing. This project represents
            our commitment to leveraging technology for educational enrichment
            and community engagement.
          </p>
          <p className="text-center text-sm md:text-base lg:text-xl">
            Through BookHUB, Satpi Crew hopes to establish a lasting resource
            that empowers readers and promotes lifelong learning. We are
            dedicated to continuous improvement and expansion of the platform's
            capabilities.
          </p>
        </div>
      </div>
      <h1 className="px-10 md:px-20 text-2xl md:text-[26px] lg:text-4xl font-bold mt-5 md:mb-6 lg:mb-8">
        Members...
      </h1>

      <div className="lg:grid lg:grid-cols-2 my-6 px-2 md:px-20 lg:px-40 ">
        {Members.map((item) => (
          <div className="card card-side  shadow-xl m-4 h-40 md:h-52 lg:h-72 p-2 ">
            <figure>
              <img
                src={item.image}
                className=" h-[8rem] md:h-[10rem] lg:h-[15rem]"
              />
            </figure>
            <div className="card-body ">
              <h2 className="card-title text-sm md:text-xl lg:text-3xl">
                {item.name}
              </h2>
              <div className=" text-sm md:text-lg lg:text-2xl font-bold ">
                <a href={item.linkedin} target="_blaank">
                  <FaLinkedinIn />
                  <span className="text-[#848897] text-[10px] md:text-sm lg:text-lg font-medium">
                    {item.linkedinName}
                  </span>
                </a>
                <a href={item.github} target="_blank" className="mb-4">
                  <FaGithub />
                  <span className="text-[#848897] text-[10px] md:text-sm lg:text-lg font-medium">
                    {item.githubName}
                  </span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
};

export default AboutUs;
