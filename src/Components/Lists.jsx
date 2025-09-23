import React from "react";

function Lists({ users }) {
  return (
    <div id="Lists" className="px-4 md:px-10 w-full">
      {/* Lists Heading */}
      <div className="flex items-center gap-3 cursor-pointer p-2 rounded-md flex-wrap">
        <svg
          className="h-8 w-8 flex-shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M19 22H5C3.34315 22 2 20.6569 2 19V3C2 2.44772 2.44772 2 3 2H17C17.5523 2 18 2.44772 18 3V15H22V19C22 20.6569 20.6569 22 19 22ZM18 17V19C18 19.5523 18.4477 20 19 20C19.5523 20 20 19.5523 20 19V17H18ZM16 20V4H4V19C4 19.5523 4.44772 20 5 20H16ZM6 7H14V9H6V7ZM6 11H14V13H6V11ZM6 15H11V17H6V15Z"></path>
        </svg>
        <h1 className="text-2xl font-bold tracking-wide flex-shrink-0">Lists</h1>
      </div>

      {/* Lists */}
      <div className="mt-5 border border-purple-200 shadow-lg rounded-xl h-72 md:h-80 md:h-[30vw] overflow-auto p-4">
        <ul className="space-y-3">
          {users &&
            users.map((item, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-purple-50 p-3 rounded-lg shadow-md"
              >
                <span className="font-medium text-gray-700">{item.taskName}</span>
                <span
                  className={`text-md ${
                    item.status ? "text-green-600" : "text-red-500"
                  } font-semibold`}
                >
                  {item.status ? "Completed" : "Pending"}
                </span>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}

export default Lists;
