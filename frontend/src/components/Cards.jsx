import React from "react";
import DownloadButton from "./DownloadButton ";
import { Link } from "react-router-dom";

function Cards({ item }) {
  return (
    <>
      <div className="mt-4 my-3 p-2">
        <div className="card w-92 bg-[#F2F2F2] shadow-xl hover:scale-105 duration-200  dark:bg-[#191818] dark:text-white dark:border">
          <figure className="h-40 md:h-52 w-full overflow-hidden">
            <img src={item.image} alt="Shoes" />
          </figure>
          <div className="p-2 card-body h-54">
            <div className=" flex justify-between">
              <h2 className="text-xs md:text-base h-[30px] md:h-[50px] card-title line-clamp-1 md:line-clamp-2">
                {item.name}
              </h2>
              <div className="text-[9px] md:text-sm badge p-2 md:p-3 bg-[#FB635D] text-white ">
                {item.category}
              </div>
            </div>

            <p className="h-[30px] md:h-[65px] text-[10px] md:text-sm  line-clamp-2 md:line-clamp-3">
              {item.title}
            </p>

            <div className=" flex gap-2">
              <Link
                to={`/pdf-viewer?url=${encodeURIComponent(item.pdf_file)}`}
                className="w-full text-center text-sm md:text-base cursor-pointer px-[5px] py-[2px] md:px-2 md:py-1 rounded-full border-[2px]  bg-[#FB635D] text-white hover:bg-[#e04f49] duration-200"
              >
                Read 
              </Link>
              
              <DownloadButton
                pdfUrl={item.pdf_file}
                fileName={`${item.name}.pdf`}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cards;
