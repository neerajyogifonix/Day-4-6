import React from "react";

function MobileSidebar({ isOpen, onClose }) {
  const navList = [
    {
      title: "Home",
      navigate: "#home",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path d="M3 9.75L12 3l9 6.75V21a.75.75 0 01-.75.75H3.75A.75.75 0 013 21V9.75z" />
        </svg>
      ),
    },
    {
      title: "DashBoard",
      navigate: "#dashboard",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path d="M3 13h8V3H3v10zm10 8h8v-6h-8v6zm0-18v6h8V3h-8zm-10 8v8h8v-8H3z" />
        </svg>
      ),
    },
    {
      title: "Tasks",
      navigate: "#tasks",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M5 6h14M5 18h14" />
        </svg>
      ),
    },
    {
      title: "Create Task",
      navigate: "#createTask",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path d="M12 4v16m8-8H4" />
        </svg>
      ),
    },
    {
      title: "Footer",
      navigate: "#footer",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path d="M3 19h18M9 5v10m6-10v10" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      />

      {/* Sidebar Drawer (slides from right) */}
      <div
        className={`fixed top-0 right-0 h-full w-full bg-white shadow-lg z-50 flex flex-col py-6 px-4 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Logo Section */}
        <div className="flex items-center gap-3 mb-8 border-b border-purple-200 pb-3">
          <div className="relative h-10 w-10 p-2 bg-gradient-to-br from-fuchsia-500 to-purple-500 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24" fill="rgba(255,255,255,1)" className="h-6 w-6">
              <path d="M13 9H21L11 24V15H4L13 0V9ZM11 11V7.22063L7.53238 13H13V17.3944L17.263 11H11Z"></path>
            </svg>
          </div>
          <h1 className="text-2xl font-extrabold tracking-wider bg-gradient-to-br from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
            Taskify
          </h1>
        </div>

        {/* Nav Items */}
        <div className="flex flex-col gap-5">
          {navList.map((item, index) => (
            <a
              key={index}
              href={item.navigate}
              onClick={onClose}
              className="flex items-center gap-4 text-lg font-semibold border-l-4 border-transparent hover:text-purple-500 hover:border-purple-500 transition-colors p-2 rounded-md hover:bg-zinc-100"
            >
              {item.icon}
              {item.title}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

export default MobileSidebar;
