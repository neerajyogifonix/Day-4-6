import React from "react";

function Home() {
  return (
    <div id="home" className="w-full min-h-screen flex flex-col items-center justify-start px-4 md:px-0">
      {/* Homepage Image */}
      <img
        className="mx-auto mt-8 w-64 md:w-80 md:w-96 lg:w-[400px] h-auto"
        src="Homepage Image.gif"
        alt="Homepage"
      />

      {/* Heading */}
      <div className="flex  items-center justify-center gap-5 mt-10">
        <div className="relative h-10 w-10 md:h-20 md:w-20 p-2 bg-gradient-to-br from-fuchsia-500 to-purple-500 rounded-lg flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="rgba(255,255,255,1)"
            className="h-8 w-8 md:h-10 md:w-10"
          >
            <path d="M13 9H21L11 24V15H4L13 0V9ZM11 11V7.22063L7.53238 13H13V17.3944L17.263 11H11Z"></path>
          </svg>
          <div className="h-3 w-3 md:h-4 md:w-4 bg-white rounded-full absolute -bottom-0 animate-ping"></div>
        </div>
        <div>
          <h1 className="mb-1 md:mb-0 text-4xl md:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-wider bg-gradient-to-br from-fuchsia-500 to-purple-500 bg-clip-text text-transparent text-center md:text-left">
            TASKIFY
          </h1>
        </div>
      </div>

      <h3 className="text-base md:text-lg md:text-xl text-center mt-4">
        Manage Your Tasks Efficiently
      </h3>
    </div>
  );
}

export default Home;
