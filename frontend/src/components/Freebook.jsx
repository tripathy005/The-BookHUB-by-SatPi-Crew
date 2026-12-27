import React, { useEffect, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import axios from "axios";
import CardsForFree from "../components/cardsForFree.jsx";

function FreeBook() {
  // State for books and loading
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state

  useEffect(() => {
    const getBooks = async () => {
      try {
        const res = await axios.get("http://localhost:5005/book");
        // const res = await axios.get("http://10.113.60.149:5005/book");
        setBooks(res.data);
      } catch (error) {
        console.log("Error fetching books:", error);
      } finally {
        setLoading(false); // Stop loader after fetching
      }
    };
    getBooks();
  }, []);

  // Filter books to only show free ones
  const freebooks = books.filter((data) => data.category === "Free");

  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="max-w-screen-2xl mx-auto md:px-20 px-[1.8rem] mb-10">
      <div>
        <h1 className="font-semibold text-xl pb-2">Free Offered Courses</h1>
        <p>
          Dive into our free books section and discover a world of reading
          without cost. Enjoy a curated selection of literary gems, available
          for your enjoyment.
        </p>
      </div>

      {/* Show Loader While Fetching Data */}
      {loading ? (
        <div className="flex justify-center items-center h-40">
          <span className="loading loading-dots loading-xl bg-[#FB635D] h-10 w-16"></span>
        </div>
      ) : (
        // Show Slider when data is loaded
        <Slider {...settings}>
          {freebooks.map((item) => (
            <CardsForFree item={item} key={item.id} />
          ))}
        </Slider>
      )}
    </div>
  );
}

export default FreeBook;
