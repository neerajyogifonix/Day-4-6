import React from "react";

function Sidebar({ sideBar }) {
  const navList = [
    {
      title: "Home",
      navigate: "#home",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M3 9.75L12 3l9 6.75V21a.75.75 0 01-.75.75H3.75A.75.75 0 013 21V9.75z" />
        </svg>
      ),
    },
    {
      title: "DashBoard",
      navigate: "#dashboard",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M3 13h8V3H3v10zm10 8h8v-6h-8v6zm0-18v6h8V3h-8zm-10 8v8h8v-8H3z" />
        </svg>
      ),
    },
    {
      title: "Tasks",
      navigate: "#tasks",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M5 12h14M5 6h14M5 18h14" />
        </svg>
      ),
    },
    {
      title: "Create Task",
      navigate: "#createTask",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 4v16m8-8H4" />
        </svg>
      ),
    },
    {
      title: "Footer",
      navigate: "#footer",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M3 19h18M9 5v10m6-10v10" />
        </svg>
      ),
    },
  ];

  return (
    <div
      className={`${
        sideBar ? "py-3" : "py-3"
      }  h-full flex flex-col justify-start md:justify-start  mt-8 md:mt-0`}
    >

      
      {/* Heading */}
      <div className={`hidden md:flex items-center justify-center ${sideBar ? "gap-5" : ""} pb-1.5 border-b-2 border-purple-200`}>
        <div className="relative h-8 w-8 p-1 bg-gradient-to-br from-fuchsia-500 to-purple-500 rounded-lg flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="rgba(255,255,255,1)"
            className="h-6 w-6"
          >
            <path d="M13 9H21L11 24V15H4L13 0V9ZM11 11V7.22063L7.53238 13H13V17.3944L17.263 11H11Z"></path>
          </svg>
          <div className="h-3 w-3 bg-white rounded-full absolute -bottom-0 animate-ping"></div>
        </div>
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            sideBar ? "w-auto opacity-100" : "w-0 opacity-0"
          }`}
        >
          <h1 className="text-3xl font-extrabold tracking-wider bg-gradient-to-br from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
            Taskify
          </h1>
        </div>
      </div>

      {/* Nav Items */}
      <div
        className={`mt-8 md:mt-12 flex flex-col gap-4 md:gap-6 ${
          sideBar ? "px-4 md:px-5" : "px-2"
        }`}
      >
        {navList.map((item, index) => (
          <a
            href={item.navigate}
            key={index}
            className="flex border-l-4 border-transparent hover:text-purple-500 hover:border-l-purple-500 transition-colors items-center gap-3 cursor-pointer p-2 rounded-md hover:bg-zinc-100"
          >
            {item.icon}
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                sideBar ? "w-auto opacity-100 ml-1 text-lg md:text-xl font-bold tracking-wide" : "w-0 opacity-0"
              }`}
            >
              {item.title}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
