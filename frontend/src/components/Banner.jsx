import React from "react";
import banner from "../assets/Banner.jpg";
function Banner() {
  return (
    <>
      <div className=" max-w-screen-2xl container mx-auto  md:px-16 lg:px-20 px-4 flex flex-col md:flex-row my-10">
        <div className="w-full order-2 md:order-1 md:w-1/2 mt-10 md:mt-16 lg:mt-28">
          <div className="md:space-y-4 lg:space-y-8">
            <h1 className="text-2xl md:text-[26px] lg:text-4xl font-bold">
              Hello, welcomes here to learn something
              <span className="text-[#FB635D]">new everyday!!!</span>
            </h1>
            <p className="text-sm md:text-base lg:text-xl">
              The BookHUB: Your digital library. Explore diverse genres, find your
              next read, and connect with a community of book lovers. Start your
              literary journey today....
            </p>
            
          </div>
          <a href="/course" className="btn mt-6 bg-[#FB635D] text-white hover:bg-[#e04f49] duration-200">
            Get Started
          </a>
        </div>
        <div className=" order-1 w-full mt-10 md:mt-16 lg:mt-20 md:w-1/2">
          <img
            src={banner}
            className=" md:h-[300px] lg:w-[550px] lg:h-[440px] md:ml-8"
            alt=""
          />
        </div>
      </div>
    </>
  );
}

export default Banner;
