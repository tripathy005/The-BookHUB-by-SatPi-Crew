import React, { useState, useEffect } from "react";
import { RiFunctionAddLine } from "react-icons/ri";
import { FaUsers, FaUserPlus } from "react-icons/fa";
import { GrUserAdmin, GrUserExpert } from "react-icons/gr";
import { BiUserMinus } from "react-icons/bi";
import Cards from "../components/cardsForDashboard.jsx";
import toast from "react-hot-toast";
import axios from "axios";
import Addbookmodel from "../components/addbookmodel.jsx";
import AddUsermodel from "../components/addusermodel.jsx";

const DashboardSec = () => {
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loadingBooks, setLoadingBooks] = useState(true);


  const categories = [
    "All",
    "Free",
    "Historical",
    "Poetry",
    "Motivational",
    "Manga",
    "Other",
  ];
  //get all users
  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await axios.get("http://localhost:5005/user");
        // const res = await axios.get("http://10.113.60.149:5005/user");
        setUsers(res.data);
      } catch (error) {
        console.log("Error fetching users:", error);
      } finally {
        setLoadingUsers(false);
      }
    };
    getUsers();
  }, []);

  
  // Delete User
  const handleDeleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:5005/user/${id}`);
      // await axios.delete(`http://10.113.60.149:5005/user/${id}`);
      setUsers((prev) => prev.filter((user) => user._id !== id));
      toast.success("User deleted successfully!");
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("Failed to delete user");
    }
  };

  // get all books
  useEffect(() => {
    const getBooks = async () => {
      try {
        const res = await axios.get("http://localhost:5005/book");
        // const res = await axios.get("http://10.113.60.149:5005/book");
        setBooks(res.data);
        setFilteredBooks(res.data);
      } catch (error) {
        console.log("Error fetching books:", error);
      } finally {
        setLoadingBooks(false);
      }
    };
    getBooks();
  }, []);

  //filter books
  const filterByCategory = (category) => {
    setSelectedCategory(category);
    if (category === "All") {
      setFilteredBooks(books);
    } else {
      const filteredResults = books.filter(
        (book) => book.category.trim().toLowerCase() === category.toLowerCase()
      );
      setFilteredBooks(filteredResults);
    }
  };

  // Update Book
  const handleUpdateBook = async (id, updatedBook) => {
    try {
      await axios.put(`http://localhost:5005/book/${id}`, updatedBook);
      const res = await axios.get("http://localhost:5005/book");
      // await axios.put(`http://10.113.60.149:5005/book/${id}`, updatedBook);
      // const res = await axios.get("http://10.113.60.149:5005/book");
      setBooks(res.data);
      setFilteredBooks(res.data);
      toast.success("Book updated successfully!");
    } catch (error) {
      console.error("Error updating book:", error);
      toast.error("Failed to update book");
    }
  };
  // Delete Book
  const handleDeleteBook = async (id) => {
    try {
      await axios.delete(`http://localhost:5005/book/${id}`);
      // await axios.delete(`http://10.113.60.149:5005/book/${id}`);
      setBooks((prev) => prev.filter((book) => book._id !== id));
      setFilteredBooks((prev) => prev.filter((book) => book._id !== id));
      toast.success("Book deleted successfully!");
    } catch (error) {
      console.error("Error deleting book:", error);
      toast.error("Failed to delete book");
    }
  };


  return (
    <div className="flex container">
      {/* DashboardSec navbar */}
      <div className="pt-20 bg-[#F2F2F2] dark:bg-[#282828] dark:text-white shadow-md w-14 md:w-20 h-screen fixed rounded-lg flex flex-col items-center space-y-2">
        {/* Add book modal */}
        <button
          onClick={() => document.getElementById("addBook").showModal()}
          className="bg-[#FB635D] text-white hover:bg-[#e04f49] p-[.4rem] md:p-[.7rem] rounded-md duration-300 cursor-pointer"
        >
          <RiFunctionAddLine className="h-5 w-5 font-bold lg:h-6 lg:w-6" />
        </button>
        <Addbookmodel />

        {/* Add user modal */}
        <button
          onClick={() => document.getElementById("addUser").showModal()}
          className="bg-[#FB635D] text-white hover:bg-[#e04f49] p-[.4rem] md:p-[.7rem] rounded-md duration-300 cursor-pointer"
        >
          <FaUserPlus className="h-5 w-5 font-bold lg:h-6 lg:w-6" />
        </button>
        <AddUsermodel />

        {/* Get users modal */}
        <button
          onClick={() => document.getElementById("getUsers").showModal()}
          className="bg-[#FB635D] text-white hover:bg-[#e04f49] p-[.4rem] md:p-[.7rem] rounded-md duration-300 cursor-pointer"
        >
          <FaUsers className="h-5 w-5 font-bold lg:h-6 lg:w-6" />
        </button>

        {/* Users Modal */}
        <dialog id="getUsers" className="modal">
          <div className="text-[12px] md:text-base modal-box bg-[#f5ffff] dark:bg-[#282828] dark:text-white">
            <form method="dialog">
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                ✕
              </button>
            </form>
            <h2 className="text-[#FB635D] font-bold text-2xl mb-2">Users</h2>

            {/* Show Loader While Fetching Users */}
            {loadingUsers ? (
              <div className="flex justify-center items-center h-20">
                <span className="text-lg font-semibold text-gray-600">
                  Loading users...
                </span>
              </div>
            ) : (
              users.map((item) => (
                <div key={item._id} className="w-full h-10 caret-gray-50 flex">
                  <div className="w-8 md:w-10 font-bold">
                    {item.role === "user" ? <GrUserExpert /> : <GrUserAdmin />}
                  </div>
                  <div className="w-16 md:w-24 ">
                    <p className="truncate w-16 md:w-20 ">{item.fullname}</p>
                  </div>
                  <div className="mx-3">:</div>
                  <div className="w-40 md:w-60">
                    <p className="overflow-hidden truncate w-28 md:w-44">{item.email}</p>
                  </div>
                  <div className="mx-4">
                    <button
                      className="bg-[#FB635D] text-white hover:bg-[#e04f49] font-bold text-2xl md:text-3xl rounded-full"
                      onClick={() => handleDeleteUser(item._id)}
                    >
                      <BiUserMinus className="p-1" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </dialog>
      </div>

      <div className="flex container">
        <div className="w-full px-1 md:px-20 py-8 mt-10 md:mt-16 lg:mt-16 ml-[65px]">
          <h1 className="text-2xl md:text-[26px] lg:text-4xl font-bold mb-4 md:mb-6 lg:mb-8">
            Admin<span className="text-[#FB635D]"> Dashboard</span>
          </h1>
          <h2 className=" mt-3 text-lg md:text-xl lg:text-2xl font-bold mb-4 md:mb-6 lg:mb-8">
            All Books
          </h2>
          <div className="flex justify-center gap-1 md:gap-4 mt-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => filterByCategory(category)}
                className={`text-[10px] md:text-xs lg:text-base p-1 md:p-2 lg:px-4 rounded-md transition-all duration-300 ${selectedCategory === category
                    ? "bg-[#FB635D] shadow-sm text-white"
                    : "bg-[#bfbfbf] dark:bg-[#282828] dark:hover:bg-gray-500 hover:bg-gray-500 shadow-sm"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
          <hr className="mt-3" />


          {loadingBooks ? (
            <div className="flex justify-center items-center h-40">
              <span className="loading loading-dots loading-xl bg-[#FB635D] h-10 w-16"></span>
            </div>
          ) : (
            <div className="mt-3 md:mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredBooks.map((item) => (
                <Cards
                  key={item._id}
                  item={item}
                  onDelete={handleDeleteBook}
                  onUpdate={handleUpdateBook}
                />
              ))}

            </div>
          

          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardSec;