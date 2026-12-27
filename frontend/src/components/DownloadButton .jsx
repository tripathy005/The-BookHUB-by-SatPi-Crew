import React from "react";
import { IoMdCloudDownload } from "react-icons/io";

const DownloadButton = ({ pdfUrl, fileName }) => {
  const handleDownload = async () => {
    try {
      const response = await fetch(pdfUrl, { mode: "cors" }); // Fetch the file
      const blob = await response.blob(); // Convert to blob
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = fileName || "download.pdf"; // Default file name
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl); // Clean up memory
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (

    <button
      onClick={handleDownload}
      className=" md:w-full text-center text-sm md:text-base cursor-pointer px-[5px] py-[2px] md:px-2 md:py-1 rounded-full border-[2px] bg-[#FB635D] text-white hover:bg-[#e04f49] duration-200"
      >
        <p className="hidden md:block">
          Download
        </p>
      <IoMdCloudDownload className=" md:hidden block"/> 
    </button>
  );
};

export default DownloadButton;
