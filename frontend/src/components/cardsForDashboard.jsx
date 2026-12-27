import React, { useState } from "react";

const DashboardCard = ({ item, onDelete, onUpdate }) => {
  const categories = [
    "Free",
    "Historical",
    "Poetry",
    "Motivational",
    "Manga",
    "Other",
  ];

  const [formData, setFormData] = useState({
    name: item.name,
    title: item.title,
    category: item.category,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    onUpdate(item._id, formData);
    document.getElementById(`update-${item._id}`).close();
  };

  return (
    <>
      <div className="mt-4 my-3 p-2">
        <div className="card w-92 bg-[#F2F2F2] shadow-xl hover:scale-105 duration-200 dark:bg-[#191818] dark:text-white dark:border">
          <figure className="h-36 md:h-52 w-full overflow-hidden">
            <img src={item.image} alt={item.name} />
          </figure>
          <div className="p-2 card-body h-54">
            <div className="flex justify-between">
              <h2 className="text-xs md:text-base h-[30px] md:h-[50px] card-title line-clamp-1 md:line-clamp-2">
                {item.name}
              </h2>
              <div className="text-[9px] md:text-sm badge p-2 md:p-3 bg-[#FB635D] text-white">
                {item.category}
              </div>
            </div>

            <p className="h-[30px] md:h-[65px] text-[10px] md:text-sm pb-[2px] line-clamp-2 md:line-clamp-3">
              {item.title}
            </p>

            <div className="flex gap-2">
              {/* Delete Button */}
              <button
                onClick={() => onDelete(item._id)}
                className="w-full min-w-3 overflow-hidden text-center text-sm md:text-base cursor-pointer px-[5px] py-[2px] md:px-2 md:py-1 rounded-full border-[2px] bg-[#FB635D] text-white hover:bg-[#e04f49] duration-200"
              >
                Delete
              </button>

              {/* Update Button */}
              <button
                onClick={() =>
                  document.getElementById(`update-${item._id}`).showModal()
                }
                className="w-full min-w-3 overflow-hidden text-center text-xs md:text-base cursor-pointer px-[5px] py-[2px] md:px-2 md:py-1 rounded-full border-[2px] bg-[#FB635D] text-white hover:bg-[#e04f49] duration-200"
              >
                Update
              </button>

              {/* Update Modal */}
              <dialog id={`update-${item._id}`} className="modal">
                <div className="modal-box md:px-8 max-w-lg bg-[#f5ffff] dark:bg-[#282828] dark:text-white">
                  <form method="dialog" className="mb-4">
                    <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                      ✕
                    </button>
                  </form>

                  <h3 className="font-bold text-2xl text-[#FB635D]">
                    Update Book
                  </h3>

                  {/* Update Form */}
                  <form onSubmit={handleUpdate} className="mt-4">
                    <div className="mb-4">
                      <label className="block text-sm font-bold mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-bold mb-2">
                        Title
                      </label>
                      <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
                      />
                    </div>
                   
                    <div className="input-box mb-2">
                      <label htmlFor="category">Category</label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-md outline-none bg-transparent"
                      >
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

                    {/* Submit and Cancel Buttons */}
                    <div className="flex justify-end gap-4">
                      <button
                        type="button"
                        onClick={() =>
                          document.getElementById(`update-${item._id}`).close()
                        }
                        className="bg-gray-400 text-white px-4 py-2 rounded"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-[#FB635D] text-white px-4 py-2 rounded hover:bg-[#e04f49]"
                      >
                        Submit
                      </button>
                    </div>
                  </form>
                </div>
              </dialog>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardCard;

