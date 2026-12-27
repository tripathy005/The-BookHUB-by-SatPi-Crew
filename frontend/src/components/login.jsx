import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { FaEyeSlash,FaEye } from "react-icons/fa";


function Login() {
  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    const userInfo = {
      email: data.email,
      password: data.password,
    };
    await axios
    .post("http://localhost:5005/user/login", userInfo)
    // .post("http://10.113.60.149:5005/user/login", userInfo)
      .then((res) => {
        console.log(res.data);
        if (res.data) {
          toast.success('login successfully ');
          localStorage.setItem("Users", JSON.stringify(res.data.user));
          setTimeout(() => {
            window.location.reload();
          }, 1000)
          document.getElementById("login").close();
        }
      })
      .catch((err) => {
        if (err.response) {
          console.log(err.msg);
          toast.error("Error: " + err.response.data.msg);
          setTimeout(() => { }, 2000);
        }
      });
  }

  //for password change to text
  const [viewpass, setviewpass] = useState(false);
  const togglePasswordVisibility = () => {
    if (viewpass==false) {
      setviewpass(true);
    } else {
      setviewpass(false);
    }
  };


  return (
    <div>
      <dialog id="login" className="modal ">
        <div className="modal-box md:px-16 max-w-lg bg-[#f5ffff]  dark:bg-[#282828] dark:text-white">
          <form onSubmit={handleSubmit(onSubmit)} method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <Link to="/"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
              onClick={() => document.getElementById("login").close()}>
              ✕
            </Link>

            <h3 className="font-bold text-2xl text-[#FB635D]">Login</h3>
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
            {/* password */}
            <div className="  mt-4 space-y-2">
              <span>Password</span>
              <br />
              
                <div className=" relative">
                  <input
                    type={viewpass? "text":"password"}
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
                type=" button"
                onClick={(e) => {
                  e.preventDefault(); // Prevent unintended form submission
                  togglePasswordVisibility();
                }}
                className=" absolute top-2 right-2 flex items-center align-middle" >
                  {
                    viewpass? (
                      <FaEye className="ml-3 text-2xl text-[#888]  " />

                    ) : (
                      <FaEyeSlash className="ml-3 text-2xl text-[#888]  " />

                    )
                  }
                  
                  </button>
                </div>
              
            </div>
         

            {/* Button */}
            <div className="flex justify-around mt-6">
              <button className="bg-[#FB635D] text-white hover:bg-[#e04f49] rounded-md px-3 py-2  duration-200">
                Login
              </button>
              <p className="text-sm md:text-lg">
                Not registered?{" "}
                <Link to="/signup" className="underline text-blue-500 cursor-pointer">
                  Signup
                </Link>{" "}
              </p>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}

export default Login;
