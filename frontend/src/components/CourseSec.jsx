import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Cards from "../components/Cards";
import axios from "axios";

function CourseSec() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true); // Loading state

  const location = useLocation();

  const categories = [
    "All",
    "Free",
    "Historical",
    "Poetry",
    "Motivational",
    "Manga",
    "Other",
  ];

  useEffect(() => {
    const getBooks = async () => {
      try {
        const res = await axios.get("http://localhost:5005/book");
        // const res = await axios.get("http://10.113.60.149:5005/book");
        setBooks(res.data);
        setFilteredBooks(res.data); // Default: Show all books
      } catch (error) {
        console.log("Error fetching books:", error);
      } finally {
        setLoading(false); // Stop loader once data is fetched
      }
    };
    getBooks();
  }, []);

  // Filter by category
  const filterByCategory = (category) => {
    setSelectedCategory(category);
    if (category === "All") {
      setFilteredBooks(books);
    } else {
      setFilteredBooks(
        books.filter(
          (book) =>
            book.category.trim().toLowerCase() === category.toLowerCase()
        )
      );
    }
  };
  
  // Check for search term in URL
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const searchQuery = queryParams.get("search");

    if (searchQuery) {
      const filteredResults = books.filter((book) =>
        book.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredBooks(filteredResults);
    }
  }, [location.search, books]);


  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div className="pt-28 items-center justify-center text-center">
          <h1 className="text-2xl md:text-4xl">
            We're delighted to have you{" "}
            <span className="text-[#FB635D]"> Here! :) </span>
          </h1>
          <p className="text-xs md:text-base mt-6 md:mt-12">
            Dive into our comprehensive product catalog, a curated collection
            designed for your growth. Discover enriching courses, essential
            resources, and innovative tools tailored to various interests.
            Elevate your skills, broaden your horizons, and unlock new
            possibilities. Whether you're seeking professional development or
            personal enrichment, find the perfect product to fuel your journey.
          </p>
          <Link to="/">
            <button className="mt-3 md:mt-6 bg-[#FB635D] text-white px-2 py-1 md:px-4 md:py-2 rounded-md hover:bg-[#e04f49] duration-300">
              Back
            </button>
          </Link>
        </div>

        {/* Category Buttons */}
        <div className="flex justify-center gap-1 md:gap-4 mt-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => filterByCategory(category)}
              className={`text-[10px] md:text-xs lg:text-base p-1 md:p-2 lg:px-4 rounded-md transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-[#FB635D] shadow-sm text-white"
                  : "bg-[#bfbfbf] dark:bg-[#282828] dark:hover:bg-gray-500 hover:bg-gray-500 shadow-sm"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <hr className="mt-3" />

        {/* Show Loader While Loading */}
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <span className="loading loading-dots loading-xl bg-[#FB635D] h-10 w-16"></span>
          </div>
        ) : (
          <>
            {/* Show No Books Found Message */}
            {filteredBooks.length === 0 && (
              <p className="text-center text-gray-500 mt-10">
                No books found matching your search!
              </p>
            )}

            {/* Book Cards */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredBooks.map((item) => (
                <Cards key={item._id} item={item} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default CourseSec;
