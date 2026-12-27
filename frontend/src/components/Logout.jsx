import React from "react";
import { MdLogout } from "react-icons/md";
import { useAuth } from "../context/AuthProvider";
import toast from "react-hot-toast";

const Logout = () => {
    const [authUser,setAuthUser] = useAuth()
    const handleLogout = () => {
        try {
            setAuthUser({
                ...authUser,
                user:null
            
            })
            ////////////////////////////////
            localStorage.removeItem('Users')
            toast.success("Logged out successfully")
            setTimeout(() => {
              window.location.reload();
          },3000)
        } catch (error) {
            toast.error("Error: " + error.message)
            setTimeout(() =>{},2000 )
        }
    }
  return (
    <div>
      <button
        
        className=" bg-[#FB635D] text-white hover:bg-[#e04f49] px-[9px] py-[5px] md:px-3 md:py-2  rounded-md duration-300 cursor-pointer"
        onClick={handleLogout}
      >
        <MdLogout className="h-5 w-5 font-bold lg:h-6 lg:w-6" />
      </button>
    </div>
  );
};

export default Logout;
