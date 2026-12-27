import React, { useState } from "react";
import { FaUserAlt, FaEyeSlash, FaEye } from "react-icons/fa";
import { useAuth } from "../context/AuthProvider.jsx";
import axios from "axios";
import toast from "react-hot-toast";

const Profile = () => {
  // Get user data from AuthProvider context
  const [authUser, setAuthUser] = useAuth();

  // State for update form
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [updateData, setUpdateData] = useState({
    fullname: authUser?.fullname || "",
    oldPassword: "",
    newPassword: "",
  });

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdateData({ ...updateData, [name]: value });
  };

  // Handle update submission
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `http://localhost:5005/user/update/${authUser?.id}`,
        updateData
      );

      if (res.data.success) {
        toast.success("Profile updated successfully!");
        localStorage.setItem("Users", JSON.stringify(res.data.user));
        setAuthUser(res.data.user);
        setShowUpdateForm(false); // Hide the form after update
      } else {
        toast.error(res.data.msg);
      }
    } catch (error) {
      console.log("Error: ", error);
      toast.error("Error updating profile!");
    }
  };

  //for password change to text
  const [viewpass, setviewpass] = useState(false);
  const togglePasswordVisibility = () => {
    if (viewpass == false) {
      setviewpass(true);
    } else {
      setviewpass(false);
    }
  };

  return (
    <>
      <dialog id="profile" className="modal">
        <div className="modal-box w-72 md:w-96 md:px-5 bg-[#f5ffff] dark:bg-[#282828] dark:text-white">
          <form method="dialog">
            {/* Close button */}
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </form>
          <h3 className="font-bold text-2xl text-[#FB635D]">User Profile</h3>
          <div className="flex flex-col gap-8 items-center justify-center mt-10">
            <div className="bg-[#FB635D] text-white w-16 h-16 flex items-center justify-center text-[35px] rounded-full">
              <FaUserAlt />
            </div>
            <div className="gap-2">
              <div className="flex">
                <p className="font-bold w-16">NAME :</p>
                <p className="ml-2">{authUser?.fullname || "Guest"}</p>
              </div>
              <div className="flex">
                <p className="font-bold w-16">EMAIL :</p>
                <p className="ml-2">{authUser?.email || "Guest"}</p>
              </div>
              <div className="flex">
                <p className="font-bold w-16">ROLE :</p>
                <p className="ml-2">{authUser?.role || "Guest"}</p>
              </div>
            </div>

            {/* Update Button */}
            <button
              onClick={() => setShowUpdateForm(!showUpdateForm)}
              className="bg-[#FB635D] text-white px-3 py-2 rounded-md hover:bg-[#e04f49] duration-300"
            >
              {showUpdateForm ? "Cancel" : "Update Profile"}
            </button>

            {/* Update Form */}
            {showUpdateForm && (
              <form
                onSubmit={handleUpdate}
                className="w-full flex flex-col gap-3 mt-5"
              >
               
                <input
                  type="text"
                  name="fullname"
                  value={updateData.fullname}
                  onChange={handleChange}
                  placeholder="Enter new fullname"
                  className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
                />

                <div className=" relative">

                <input
                  type={viewpass ? "text" : "password"}
                  name="newPassword"
                  value={updateData.newPassword}
                  onChange={handleChange}
                  placeholder="Enter new password"
                  className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
                />
                <button
                    type=" button"
                    onClick={(e) => {
                      e.preventDefault(); // Prevent unintended form submission
                      togglePasswordVisibility();
                    }}
                    className=" absolute top-2 right-2 flex items-center align-middle"
                  >
                    {viewpass ? (
                      <FaEye className="ml-3 text-xl text-[#888]  " />
                    ) : (
                      <FaEyeSlash className="ml-3 text-xl text-[#888]  " />
                    )}
                  </button>
                </div>
                <div className=" relative">
                  <input
                    type={viewpass ? "text" : "password"}
                    name="oldPassword"
                    value={updateData.oldPassword}
                    onChange={handleChange}
                    placeholder="Enter old password"
                    className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
                    required
                  />
                  <button
                    type=" button"
                    onClick={(e) => {
                      e.preventDefault(); // Prevent unintended form submission
                      togglePasswordVisibility();
                    }}
                    className=" absolute top-2 right-2 flex items-center align-middle"
                  >
                    {viewpass ? (
                      <FaEye className="ml-3 text-xl text-[#888]  " />
                    ) : (
                      <FaEyeSlash className="ml-3 text-xl text-[#888]  " />
                    )}
                  </button>
                </div>

                <button
                  type="submit"
                  className="bg-[#FB635D] text-white px-3 py-2 rounded-md hover:bg-[#e04f49] duration-300"
                >
                  Update
                </button>
              </form>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
};

export default Profile;
