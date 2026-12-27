import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logoLight from "../assets/logoInLight.png";
import logoDark from "../assets/logoInDark.png";
import { MdLogin, MdOutlineDashboard } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import Login from "../components/login.jsx";
import Logout from "../components/Logout.jsx";
import Profile from "../components/profile.jsx";
import { useAuth } from "../context/AuthProvider.jsx";

const navbar = () => {
  const [authUser, setAuthUser] = useAuth();
  // console.log(authUser);

  //conform user is admin
  const isAdmin = authUser && authUser.role === "admin";

  //for set theme
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );

  const element = document.documentElement;
  useEffect(() => {
    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
      document.body.classList.add("dark");
    } else {
      element.classList.remove("dark");
      localStorage.setItem("theme", "light");
      document.body.classList.remove("dark");
    }
  }, [theme]);

  const [searchTerm, setSearchTerm] = useState(""); // Track search input
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim() !== "") {
      navigate(`/course?search=${searchTerm.trim()}`); // Pass search term to CourseSec
    }
  };

  //for navbar scroll effect
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navItems = (
    <>
      <li>
        <a href="/">Home</a>
      </li>
      <li>
        <a href="/course">Course</a>
      </li>
      <li>
        <a href="/contact">Contact</a>
      </li>
      <li>
        <a href="/about">About</a>
      </li>
      <li className={`${authUser ? "block" : "hidden"}`}>
        <a onClick={() => document.getElementById("profile").showModal()}>
          Profile
        </a>
      </li>
    </>
  );
  return (
    <>
      <div
        className={`navbar p-0 md:px-10 xl:px-20
          bg-[#F5FFFF] dark:bg-[#181818] dark:text-white fixed top-0 left-0 right-0 z-50 ${
            sticky
              ? "sticky-navbar shadow-md bg-[#F2F2F2] dark:bg-[#282828] dark:text-white duration-300 transition-all ease-in-out"
              : ""
          }`}
      >
        <div className=" justify-start w-[50%]">

          {/* mobile view nav bar */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="bg-[#f5ffff]  dark:bg-[#282828] dark:text-white  menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow rounded-box w-52"
            >
              {navItems}
            </ul>
          </div>
          <a href="/">
            <img
              src={theme === "light" ? logoLight : logoDark}
              alt="The Bookhub"
              className="h-[2.5rem] lg:h-[3.5rem] duration-50"
            />
          </a>
        </div>
          {/* web view nav bar*/}
        <div className="navbar-end space-x-3">
          <div className="navbar-center hidden lg:flex">
            <ul className="flex  gap-4 text-[14px]  px-1 xl:menu xl:menu-horizontal">{navItems}</ul>
          </div>

        <Profile />

          {/* Search box */}
          <form onSubmit={handleSearch} className="hidden md:block">
            <label className="px-2 py-2 border rounded-md flex items-center gap-2">
              <input
                type="text"
                className="bg-transparent"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit">
                <CiSearch className="w-4 h-4 opacity-70" />
              </button>
            </label>
          </form>

          <label className="swap swap-rotate">
            {/* this hidden checkbox controls the state */}
            <input
              type="checkbox"
              className="theme-controller"
              value="synthwave"
            />

            {/* sun icon */}
            <svg
              className="swap-off fill-current w-6 h-6 md:w-7 md:h-7"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
            </svg>

            {/* moon icon */}
            <svg
              className="swap-on fill-current w-6 h-6 md:w-7 md:h-7"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
            </svg>
          </label>

          {/* dashboard button */}

          <a
            href="/dashboard"
            className={`${
              isAdmin
                ? " bg-[#FB635D] text-white hover:bg-[#e04f49] px-[9px] py-[5px] md:px-3 md:py-2 rounded-md duration-300 cursor-pointer"
                : "hidden"
            }`}
          >
            <MdOutlineDashboard className="h-5 w-5 font-bold lg:h-6 lg:w-6" />
          </a>

          {/* logging button */}
          {authUser ? (
            <Logout />
          ) : (
            <a
              className=" bg-[#FB635D] text-white hover:bg-[#e04f49] px-[9px] py-[5px] md:px-3 md:py-2 rounded-md duration-300 cursor-pointer"
              onClick={() => document.getElementById("login").showModal()}
            >
              <MdLogin className="h-5 w-5 font-bold lg:h-6 lg:w-6" />
            </a>
          )}
          <Login />
        </div>
      </div>
    </>
  );
};

export default navbar;
