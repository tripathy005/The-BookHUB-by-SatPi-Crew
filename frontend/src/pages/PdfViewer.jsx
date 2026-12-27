import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css"; 
import Navbar from "../layouts/Navbar"

const PdfViewer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const pdfUrl = queryParams.get("url");
  const pdfjsVersion = "3.11.174"; // Match package.json


  return (
    <>
    <Navbar />
    <div className="pt-24 min-h-screen bg-[#f5f5f5] dark:bg-[#181818] text-black dark:text-white px-2 md:px-8 py-6 ">
    {/* Back Button */}
    <button
      onClick={() => navigate(-1)}
      className="mb-4 bg-[#FB635D] text-white px-4 py-2 rounded-md hover:bg-[#e04f49] duration-200"
    >
     {"< Back"} 
    </button>

    {/* Viewer Wrapper */}
    <div className="w-full max-w-6xl mx-auto shadow-lg border border-gray-300 rounded-lg overflow-hidden bg-white dark:bg-[#1f1f1f]">
      {pdfUrl ? (
       <Worker workerUrl={`https://unpkg.com/pdfjs-dist@${pdfjsVersion}/build/pdf.worker.min.js`} >

          <div className="h-[80vh] w-full overflow-auto">
            <Viewer fileUrl={pdfUrl} />
          </div>
        </Worker>
      ) : (
        <p className="text-center text-gray-500 p-10">No PDF URL provided.</p>
      )}
    </div>
  </div>
    </>
  );
};

export default PdfViewer;
