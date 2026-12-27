import React from "react";
import { Link } from "react-router-dom";

function cardsForFree({ item }) {
  return (
    <>
      <div className="mt-4 my-3 p-3">
        <div className="card w-92 bg-[#F2F2F2] shadow-xl hover:scale-105 duration-200  dark:bg-[#191818] dark:text-white dark:border">
          <figure className="h-72 w-full overflow-hidden">
            <img src={item.image} alt="Shoes" />
          </figure>
          <div className="card-body h-54">
            <div className=" flex justify-between">
              <h2 className="text-base md:text-xl h-[25px] md:h-[55px] card-title line-clamp-1 md:line-clamp-2">
                {item.name}
              </h2>
              <div className="text-[15px] md:text-base md:p-3 badge bg-[#FB635D] text-white ">
                {item.category}
              </div>
            </div>

            <p className="h-[40px] md:h-[65px] text-sm md:text-base pb-[2px] line-clamp-2 md:line-clamp-3">
              {item.title}
            </p>


            <Link
              to={`/pdf-viewer?url=${encodeURIComponent(item.pdf_file)}`}
              className="text-center cursor-pointer px-4 py-2  rounded-full border-[2px] bg-[#FB635D] text-white hover:bg-[#F04F49] duration-200"
            >
              Read Now
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default cardsForFree;
