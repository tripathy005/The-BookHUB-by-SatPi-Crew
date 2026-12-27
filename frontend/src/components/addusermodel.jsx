import React, { useState } from "react";
import { FaEyeSlash, FaEye } from "react-icons/fa";
import axios from "axios";
import toast from "react-hot-toast";

const AddUserModel = () => {
  const [viewpass, setviewpass] = useState(false);
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // Default role is 'user'

  const togglePasswordVisibility = () => {
    setviewpass(!viewpass);
  };

  // Handle form submission
  const handleAddUser = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5005/user/signup", {
      // const response = await axios.post("http://10.113.60.149:5005/user/signup", {
        fullname,
        email,
        password,
        role,
      });

      if (response.status === 201) {
        toast.success("User added successfully!");
        document.getElementById("addUser").close(); // Close modal after success
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      }
    } catch (error) {
      console.error("Error adding user:", error);
      toast.error(error.response?.data?.msg || "Failed to add user");
    }
  };

  return (
    <>
      <dialog id="addUser" className="modal">
        <div className="modal-box h-[35rem] md:w-[30rem] bg-[#f5ffff] dark:bg-[#282828] dark:text-white">
          <form
            className="max-w-[500px] w-full px-[30px] py-[25px]"
            onSubmit={handleAddUser}
          >
            <button
              type="button"
              onClick={() => document.getElementById("addUser").close()}
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            >
              ✕
            </button>
            <h2 className="text-[#FB635D] font-bold text-2xl mb-2">
              Add New User
            </h2>

            {/* Name */}
            <div className="mt-4 space-y-2">
              <span>Name</span>
              <input
                type="text"
                placeholder="Enter full name"
                className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                required
              />
            </div>

            {/* Email */}
            <div className="mt-4 space-y-2">
              <span>Email</span>
              <input
                type="email"
                placeholder="Enter email"
                className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className="mt-4 space-y-2">
              <span>Password</span>
              <div className="relative">
                <input
                  type={viewpass ? "text" : "password"}
                  placeholder="Enter password"
                  className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute top-1 right-2 flex items-center"
                >
                  {viewpass ? (
                    <FaEye className="text-2xl text-[#888]" />
                  ) : (
                    <FaEyeSlash className="text-2xl text-[#888]" />
                  )}
                </button>
              </div>
            </div>

            {/* Role Selection */}
            <div className="mt-4 space-y-2">
              <span>Role</span>
              <select
                className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option className="dark:bg-[#282828]" value="user">
                  User
                </option>
                <option className="dark:bg-[#282828]" value="admin">
                  Admin
                </option>
              </select>
            </div>

            {/* Submit Button */}
            <div className="mt-4">
              <button
                type="submit"
                className="mt-2 bg-[#FB635D] w-full text-white text-base hover:bg-[#e04f49] rounded-md px-3 py-2 duration-200"
              >
                ADD USER
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
};

export default AddUserModel;
