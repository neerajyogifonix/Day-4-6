import React, { useEffect, useState } from "react";
import Home from "./Components/Home";
import Form from "./Components/Form";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import Dashboard from "./Components/Dashboard";
import Tasks from "./Components/Tasks";
import Footer from "./Components/Footer";
import Lists from "./Components/Lists";
import DashboardChart from "./Components/DashboardChart";
import MobileSidebar from "./Components/MobileSidebar";

function App() {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("users");
    return saved
      ? JSON.parse(saved)
      : [
          {
            taskName: "Task Name",
            status: false,
            description:
              "Abhay Parmar, a guy from APGC, died due to excessive backlogs in subjects",
            image:
              "https://i.pinimg.com/736x/6f/a3/6a/6fa36aa2c367da06b2a4c8ae1cf9ee02.jpg",
          },
        ];
  });

  const [sideBar, setSideBar] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false)

 const mobileSidebarController = () => {
    setMenuOpen(prev => !prev);
  }

  const [completedTasks, setCompletedTasks] = useState(
    users.filter((item) => item.status).length
  );
  const [pendingTasks, setPendingTasks] = useState(
    users.filter((item) => !item.status).length
  );

  useEffect(() => {
    setCompletedTasks(users.filter((item) => item.status).length);
    setPendingTasks(users.filter((item) => !item.status).length);
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleCompletedButton = (id) => {
    const newUsers = users.map((item, index) => {
      if (index === id) {
        return { ...item, status: true };
      } else {
        return item;
      }
    });
    setUsers(newUsers);
  };

  const handelFormSubmitData = (data) => {
    setUsers([...users, data]);
  };

  const handelRemoveButton = (id) => {
    const filtered = users.filter((_, index) => index !== id);
    setUsers(filtered);
  };

  return (
    <div className="h-screen w-screen md:grid grid-cols-[auto_1fr] overflow-hidden">
      {/* Sidebar */}
      <div
        className="hidden md:block relative h-full bg-gradient-to-r from-[#fdf6e3]/50 via-[#eaeaff]/50 to-[#f7ecff]/50 border-r-2 border-purple-200 transition-all duration-300 ease-in-out"
        style={{ width: sideBar ? "220px" : "70px" }}
      >
        <div className={` ${sideBar ? "block" : "hidden"} md:block`} >
        <Sidebar sideBar={sideBar} />
        </div>
        <div
          onClick={() => setSideBar((prev) => !prev)}
          className="w-10 h-10 cursor-pointer p-2 absolute top-16 -right-5 rounded-full border-r-2 border-t-2 border-purple-200 bg-gradient-to-r from-[#fdf6e3]/100 via-[#eaeaff]/100 to-[#f7ecff]/100 transition-all duration-300 ease-in-out"
        >
          {sideBar ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="rgba(208,73,241,1)"
            >
              <path d="M20.5956 3.90332L15.9994 8.49951L20.5956 13.0957L22.0098 11.6815L18.8278 8.49951L22.0098 5.31753L20.5956 3.90332ZM21 19.9995V17.9995H3V19.9995H21ZM12 12.9995V10.9995H3V12.9995H12ZM12 5.99951V3.99951H3V5.99951H12Z"></path>
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="rgba(208,73,241,1)"
            >
              <path d="M21 17.9995V19.9995H3V17.9995H21ZM17.4038 3.90332L22 8.49951L17.4038 13.0957L15.9896 11.6815L19.1716 8.49951L15.9896 5.31753L17.4038 3.90332ZM12 10.9995V12.9995H3V10.9995H12ZM12 3.99951V5.99951H3V3.99951H12Z"></path>
            </svg>
          )}
        </div>
      </div>


      {/* Main Content */}
      <div className="flex flex-col h-screen">
      
        {/* Navbar */}
        <div className="h-14 z-50 bg-gradient-to-r from-[#fdf6e3]/100 via-[#eaeaff]/100 to-[#f7ecff]/100 border-b-2 border-purple-200">
          <Navbar mobileSidebarController={mobileSidebarController}/>
        </div>
        
        {/* Sidebar For Mobile */}
        <MobileSidebar isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          <Home />
          <Dashboard
              users={users}
              completedTasks={completedTasks}
              pendingTasks={pendingTasks}
            />
          <div className="md:grid md:grid-cols-2 md:px-5">
          
            <DashboardChart
            users={users}
            completedTasks={completedTasks}
            pendingTasks={pendingTasks}
          />
            <Lists
              users={users}
              completedTasks={completedTasks}
              pendingTasks={pendingTasks}
            />
          </div>
          <div className="md:grid grid-cols-6 p-5 mt-16">
            <div className="col-span-4 mb-10 md:mb-0">
              <Tasks
                users={users}
                handelRemoveButton={handelRemoveButton}
                handleCompletedButton={handleCompletedButton}
              />
            </div>
            <div className="col-span-2">
              <Form handelFormSubmitData={handelFormSubmitData} />
            </div>
          </div>

          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;


































