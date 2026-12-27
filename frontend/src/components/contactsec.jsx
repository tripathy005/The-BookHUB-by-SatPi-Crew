import React from "react";
import wall from "../assets/wall.jpeg";
import { useState } from "react";
import toast from "react-hot-toast";

const Contactsec = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "6ef513d0-2de7-46ae-b9eb-7aa38ad1405e");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      toast.success("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
      toast.error("Error in submitting form");
    }
  };

  return (
    <>
      <div className=" flex items-center justify-center px-4 py-8 mt-10 md:mt-16 lg:mt-16 ">
        <div className="h-[22rem] flex justify-center align-middle ">
          <div className="modal-box h-[23rem] md:w-[30rem] bg-[#f5ffff] dark:bg-[#282828] dark:text-white ">
            <form
              onSubmit={onSubmit}
              className=" max-w-[500px] w-full px-[30px] py-[25px]bg-[#f5ffff] "
            >
              <h2 className="text-[#FB635D] font-bold text-2xl mb-2">
                Contact
              </h2>
              <div className="input-box mb-2">
                <label htmlFor="">Full name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter Full name"
                  className="w-full
                   px-3 py-1 border rounded-md outline-none bg-transparent"
                  required
                />
              </div>
              <div className="input-box mb-2">
                <label htmlFor="">Email address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email address"
                  className="w-full px-3 py-1 border rounded-md outline-none bg-transparent"
                  required
                />
              </div>
              <div className="input-box mb-3">
                <label htmlFor="">Your message</label>
                <textarea
                  name="message"
                  placeholder="Enter your message"
                  className="w-full px-3 py-1 border rounded-md outline-none bg-transparent"
                  required
                ></textarea>
              </div>
              <div>
                <button
                  type="submit"
                  className="bg-[#FB635D] w-full text-white text-base hover:bg-[#e04f49] rounded-md px-3 py-2  duration-200"
                >
                  POST
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contactsec;
