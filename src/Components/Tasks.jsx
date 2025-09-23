import React from "react";
import Cards from "./Cards";

function Tasks({ users, handelRemoveButton, handleCompletedButton }) {
  return (
    <div
      id="tasks"
      className="w-full rounded-xl bg-gradient-to-r from-[#fdf6e3]/50 via-[#eaeaff]/50 to-[#f7ecff]/50 border border-purple-200 p-4"
    >
      {/* Heading */}
      <div className="flex items-center gap-3 cursor-pointer p-2 rounded-md">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-purple-400 flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M5 12h14M5 6h14M5 18h14" />
        </svg>
        <h1 className="text-xl md:text-2xl font-bold tracking-wide text-center md:text-left">
          Tasks
        </h1>
      </div>

      {/* Task Cards */}
      <div className="mt-2 h-72 md:h-96 overflow-y-auto w-full">
        <Cards
          users={users}
          handelRemoveButton={handelRemoveButton}
          handleCompletedButton={handleCompletedButton}
        />
      </div>
    </div>
  );
}

export default Tasks;
