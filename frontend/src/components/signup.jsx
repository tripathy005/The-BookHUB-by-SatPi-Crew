import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Login from "../components/login.jsx";
import { FaEyeSlash, FaEye } from "react-icons/fa";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

const signup = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      fullname: data.fullname,
      email: data.email,
      password: data.password,
    };
    await axios
      .post("http://localhost:5005/user/signup", userInfo)
      .then((res) => {
        console.log(res.data);
        if (res.data) {
          toast.success("Signup successful");
          navigate(from, { replace: true });
          setTimeout(() => {
            window.location.reload();
            localStorage.setItem("Users", JSON.stringify(res.data.user));
          }, 1000);
        }
      })
      .catch((err) => {
        if (err.response) {
          console.log(err);
          toast.error("Error:" + err.response.data.msg);
        }
      });
  };

  //for password change to text
  const [viewpass, setviewpass] = useState(false);
  const togglePasswordVisibility = () => {
    if (viewpass == true) {
      setviewpass(false);
    } else {
      setviewpass(true);
    }
  };

  return (
    <>
      <div className=" flex h-screen items-center justify-center ">
        <div className="w-[600px] ">
          <div className=" modal-box md:px-16 bg-[#f5ffff]  dark:bg-[#282828] dark:text-white ">
            <form onSubmit={handleSubmit(onSubmit)} method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <Link
                to="/"
                className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
              >
                ✕
              </Link>

              <h3 className="font-bold text-2xl text-[#FB635D]">Signup</h3>
              <div className="mt-4 space-y-2">
                <span>Name</span>
                <br />
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
                  {...register("fullname", { required: true })}
                />
                <br />
                {errors.fullname && (
                  <span className="text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </div>
              {/* Email */}
              <div className="mt-4 space-y-2">
                <span>Email</span>
                <br />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
                  {...register("email", { required: true })}
                />
                <br />
                {errors.email && (
                  <span className="text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </div>
              <div className="  mt-4 space-y-2">
                <span>Password</span>
                <br />

                <div className=" relative">
                  <input
                    type={viewpass ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
                    {...register("password", { required: true })}
                  />
                  <br />
                  {errors.password && (
                    <span className="text-sm text-red-500">
                      This field is required
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.preventDefault(); // Prevent unintended form submission
                      togglePasswordVisibility();
                    }}
                    className=" absolute top-2 right-2 flex items-center align-middle"
                  >
                    {viewpass ? (
                      <FaEye className="ml-3 text-2xl text-[#888]  " />
                    ) : (
                      <FaEyeSlash className="ml-3 text-2xl text-[#888]  " />
                    )}
                  </button>
                </div>
              </div>

              {/* Button */}
              <div className="flex justify-around mt-6">
                <button className="bg-[#FB635D] text-white hover:bg-[#e04f49] rounded-md px-3 py-2  duration-200">
                  Signup
                </button>
                <p className="text-sm md:text-lg">
                  Have account?
                  <br />
                  <Link
                    to="/"
                    className="underline text-blue-500 cursor-pointer"
                  >
                    Go to Home
                  </Link>{" "}
                     & Login
                  {/* <Login /> */}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default signup;
