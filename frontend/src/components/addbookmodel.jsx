import React, { useState } from "react";
import Axios from "axios";
import toast from "react-hot-toast";

const AddBookModel = () => {
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    category: "",
    image: null,
    pdf_file: null,
  });

  const [loading, setLoading] = useState(false);
  const categories = ["Free", "Historical", "Poetry", "Motivational","Manga", "Other"];



  const cloud = import.meta.env.VITE_CLOUD_NAME; // Use VITE_ prefix for frontend env vars

  // Upload image or file to Cloudinary and get the URL
const handleFileUpload = async (file, resourceType) => {
  console.log(`Uploading ${resourceType} to Cloudinary...`);
  const cloudinaryUrl =
    resourceType === "image"
      ? `https://api.cloudinary.com/v1_1/${cloud}/image/upload`
      : `https://api.cloudinary.com/v1_1/${cloud}/raw/upload `; 

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "satpicrew");
  formData.append("resource_type", resourceType); // "image" for images, "raw" for PDFs

  try {
    const response = await Axios.post(cloudinaryUrl, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data.secure_url; // Return uploaded file URL
  } catch (error) {
    console.error(`${resourceType} upload failed`, error);
    toast.error(`${resourceType} upload failed`);
    setLoading(false); // End loader
    throw new Error(`${resourceType} upload failed`);
  }
};

  // Handle input changes
  const handleChange = async (e) => {
    const { name, value, type, files } = e.target;

    if (type === "file" && files.length > 0) {
      setLoading(true);
      const uploadedUrl = await handleFileUpload(
        files[0],
        name === "image" ? "image" : "raw"
      );
      setFormData((prevData) => ({
        ...prevData,
        [name]: uploadedUrl,
      }));
      setLoading(false);
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

// Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  
    try {
      if (!formData.image || !formData.pdf_file) {
        toast.error("Please upload both an image and a PDF file.");
        return;
      }
  
      const dataToSend = {
        name: formData.name,
        title: formData.title,
        category: formData.category,
        image: formData.image, // Cloudinary image URL
        pdf_file: formData.pdf_file, // Cloudinary PDF URL
      };
  
      console.log("Sending data to backend:", dataToSend);
  
      const response = await Axios.post(
        "http://localhost:5005/book/addBook",
        // "http://10.113.60.149:5005/book/addBook",
        dataToSend,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
  
      console.log("Book added successfully:", response.data);
      toast.success("Book added successfully!");
      setTimeout(() => {
       window.location.reload();
     }, 1000)
      document.getElementById("addBook").close();
    } catch (error) {
      console.error("Error during form submission:", error);
      toast.error("Error adding the book.");
    }
  };

  return (
    <dialog id="addBook" className="modal">
      <div className="modal-box h-[36rem] md:w-[30rem] bg-[#f5ffff] dark:bg-[#282828] dark:text-white">
        <form
          className="max-w-[500px] w-full px-[30px] py-[25px]"
          onSubmit={handleSubmit}
        >
          <button
            type="button"
            onClick={() => document.getElementById("addBook").close()}
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          >
            ✕
          </button>
          <h2 className="text-[#FB635D] font-bold text-2xl mb-2">Add Books</h2>

          {/* Name Field */}
          <div className="input-box mb-2">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter Name of Book"
              className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
            />
          </div>

          {/* Title Field */}
          <div className="input-box mb-2">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter the Title"
              className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
            />
          </div>

          {/* Category Dropdown */}
          <div className="input-box mb-2">
            <label htmlFor="category">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
            >
              <option value="" disabled>
                Select a category
              </option>
              {categories.map((category, index) => (
                <option
                  key={index}
                  value={category}
                  className="dark:text-[#fff] dark:bg-[#282828] hover:bg-[#FB635D]"
                >
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Image Upload */}
          <div className="input-box mb-2">
            <label htmlFor="image">Book Image</label>
            <input
              type="file"
              name="image"
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
            />
          </div>

          {/* PDF Upload */}
          <div className="input-box mb-2">
            <label htmlFor="pdf_file">Upload PDF</label>
            <input
              type="file"
              name="pdf_file"
              accept="application/pdf"
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
            />
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="mt-2 bg-[#FB635D] w-full text-white text-base hover:bg-[#e04f49] rounded-md px-3 py-2 duration-200"
            >
              ADD
            </button>
          </div>

          {/* Loader */}
          {loading && (
            <div className="flex items-center justify-center bg-black h-[36rem] w-full  absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2  bg-opacity-50 p-2.5  rounded-lg">
              <span className="loading loading-dots loading-xl bg-[#FB635D] h-10 w-16"></span>
            </div>
          )}
        </form>
      </div>
    </dialog>
  );
};

export default AddBookModel;
