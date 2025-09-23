import React from "react";

function Card({ users, handelRemoveButton, id, handleCompletedButton }) {
  const { taskName, status, description, priority } = users;

  // Dynamic badge color for priority
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-600 border-red-300";
      case "Medium":
        return "bg-yellow-100 text-yellow-600 border-yellow-300";
      case "Low":
        return "bg-green-100 text-green-600 border-green-300";
      default:
        return "bg-gray-100 text-gray-500 border-gray-300";
    }
  };

  return (
    <div className="group relative h-[60vw] md:h-[18vw] w-[60vw] md:w-[18vw] bg-white shadow-lg rounded-xl border border-gray-200 cursor-pointer overflow-hidden">
      {/* Card Content */}
      <div className="z-50 w-full absolute h-full flex flex-col justify-between md:px-2 py-3">
        {/* Top Section */}
        <div className="flex flex-col items-center">
          {/* Icon */}
          <div className="w-5 h-5 md:w-10 md:h-10 rounded-full m-2 overflow-hidden flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="rgba(210,72,240,1)"
            >
              <path d="M15.2238 15.5079L13.0111 20.1581C12.8687 20.4573 12.5107 20.5844 12.2115 20.442C12.1448 20.4103 12.0845 20.3665 12.0337 20.3129L8.49229 16.5741C8.39749 16.474 8.27113 16.4096 8.13445 16.3918L3.02816 15.7243C2.69958 15.6814 2.46804 15.3802 2.51099 15.0516C2.52056 14.9784 2.54359 14.9075 2.5789 14.8426L5.04031 10.3192C5.1062 10.1981 5.12839 10.058 5.10314 9.92253L4.16 4.85991C4.09931 4.53414 4.3142 4.22086 4.63997 4.16017C4.7126 4.14664 4.78711 4.14664 4.85974 4.16017L9.92237 5.10331C10.0579 5.12855 10.198 5.10637 10.319 5.04048L14.8424 2.57907C15.1335 2.42068 15.4979 2.52825 15.6562 2.81931C15.6916 2.88421 15.7146 2.95507 15.7241 3.02833L16.3916 8.13462C16.4095 8.2713 16.4739 8.39766 16.5739 8.49245L20.3127 12.0338C20.5533 12.2617 20.5636 12.6415 20.3357 12.8821C20.2849 12.9357 20.2246 12.9795 20.1579 13.0112L15.5078 15.224C15.3833 15.2832 15.283 15.3835 15.2238 15.5079ZM16.0206 17.435L17.4348 16.0208L21.6775 20.2634L20.2633 21.6776L16.0206 17.435Z"></path>
            </svg>
          </div>

          {/* Task Name */}
          <h1 className="text-base md:text-lg font-semibold text-center">
            {taskName ? taskName : "Task Name"}
          </h1>

          <div className="flex  items-center gap-2 mt-2">
            {/* Status */}
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                status ? "border-green-500" : "border-red-500"
              } ${status ? "text-green-500" : "text-red-500"}`}
            >
              {status ? "Completed" : "Pending"}
            </span>

            {/* Priority Badge */}
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full border ${getPriorityColor(
                priority
              )}`}
            >
              {priority || "None"}
            </span>
          </div>

          {/* Description */}
          <p className="text-xs text-center mt-2 px-1">
            {description ? description.slice(0, 90) + "..." : "No description"}
          </p>
        </div>

        {/* Bottom Section - Buttons fixed */}
        <div className="absolute bottom-2 md:bottom-3 w-full flex gap-2 justify-center">
          {!status && (
            <button
              onClick={() => handleCompletedButton(id)}
              className="text-xs font-semibold px-3 py-1 rounded-full bg-green-500 text-white hover:bg-green-400 transition"
            >
              Completed
            </button>
          )}
          <button
            onClick={() => handelRemoveButton(id)}
            className="text-xs font-semibold px-3 py-1 rounded-full bg-red-500 text-white hover:bg-red-400 transition"
          >
            Remove
          </button>
        </div>
      </div>

      {/* Decorative Hover Effect */}
      <div className="absolute hidden md:block w-full h-full top-0 left-0 rounded-xl overflow-hidden">
        <div className="group-hover:w-[60vw] md:group-hover:w-[30vw] group-hover:h-[60vw] md:group-hover:h-[30vw] absolute rounded-full -left-20 -bottom-20 bg-fuchsia-100 w-0 h-0 duration-1000"></div>
      </div>
    </div>
  );
}

export default Card;
