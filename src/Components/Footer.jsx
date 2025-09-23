import React from "react";

function Footer() {
  const navList = [
    { title: "Home", navigate: "#home", icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M3 9.75L12 3l9 6.75V21a.75.75 0 01-.75.75H3.75A.75.75 0 013 21V9.75z" /></svg> },
    { title: "DashBoard", navigate: "#dashboard", icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M3 13h8V3H3v10zm10 8h8v-6h-8v6zm0-18v6h8V3h-8zm-10 8v8h8v-8H3z" /></svg> },
    { title: "Tasks", navigate: "#tasks", icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M5 6h14M5 18h14" /></svg> },
    { title: "Create Task", navigate: "#createTask", icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M12 4v16m8-8H4" /></svg> },
    { title: "Footer", navigate: "#footer", icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M3 19h18M9 5v10m6-10v10" /></svg> },
  ];

  return (
    <footer id="footer" className="mt-16 w-full py-10 px-4 md:px-6 border-t bg-white shadow-md">
      {/* Logo Section */}
      <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-4 mb-8">
        <div className="relative h-14 w-14 md:h-12 md:w-12 p-3 bg-gradient-to-br from-fuchsia-500 to-purple-500 rounded-lg flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="rgba(255,255,255,1)" className="h-8 w-8 md:h-6 md:w-6">
            <path d="M13 9H21L11 24V15H4L13 0V9ZM11 11V7.22063L7.53238 13H13V17.3944L17.263 11H11Z"></path>
          </svg>
        </div>
        <h1 className="text-3xl md:text-2xl font-extrabold tracking-wider bg-gradient-to-br from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
          Taskify
        </h1>
      </div>

      {/* Nav Links */}
      <div className="flex flex-wrap justify-center gap-6 md:gap-4">
        {navList.map((item, index) => (
          <a key={index} href={item.navigate} className="flex items-center gap-2 md:gap-1 text-lg md:text-base font-semibold hover:text-purple-500 transition-colors">
            {item.icon}
            <span className="hidden md:inline">{item.title}</span>
          </a>
        ))}
      </div>

      {/* Copyright */}
      <div className="text-center mt-8 text-md md:text-xs text-gray-500">
        © {new Date().getFullYear()} Taskify. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
