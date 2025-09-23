import React, { useEffect, useState } from "react";

function Dashboard({ users, pendingTasks, completedTasks }) {
  const [taskNumbers, setTaskNumber] = useState([
    { title: "Total", num: users.length, color: "#AB00EB" },
    { title: "Completed", num: completedTasks, color: "#22C55E" },
    { title: "Pending", num: pendingTasks, color: "#EF4444" },
    {
      title: "Productivity",
      num: completedTasks * users.length / 100 + "%",
      color: "#FACC15",
    },
  ]);

  useEffect(() => {
    setTaskNumber([
      { title: "Total", num: users.length, color: "#AB00EB" },
      { title: "Completed", num: completedTasks, color: "#22C55E" },
      { title: "Pending", num: pendingTasks, color: "#EF4444" },
      {
        title: "Productivity",
        num:
          users.length === 0
            ? "0%"
            : Math.round((completedTasks / users.length) * 100) + "%",
        color: "#FACC15",
      },
    ]);
  }, [users, completedTasks, pendingTasks]);

  return (
    <div id="dashboard" className="px-4 md:px-10 mb-12">
      {/* Dashboard Heading */}
      <div className="flex items-center gap-3 cursor-pointer p-2 rounded-md flex-wrap">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M3 13h8V3H3v10zm10 8h8v-6h-8v6zm0-18v6h8V3h-8zm-10 8v8h8v-8H3z" />
        </svg>
        <h1 className="text-2xl font-bold tracking-wide flex-shrink-0">Dashboard</h1>
      </div>

      {/* Blocks */}
      <div className="flex flex-col md:flex-row md:flex-wrap gap-4 mt-5">
        {taskNumbers.map((item, index) => (
          <div
            key={index}
            style={{ borderColor: item.color }}
            className="flex items-center p-2 h-28 w-full md:w-[calc(50%-0.5rem)]  mt-1 bg-gradient-to-r from-[#fdf6e3]/50 via-[#eaeaff]/50 to-[#f7ecff]/50 border rounded-2xl shadow-lg transition transform"
          >
            <div>
              <svg
                className="h-16 w-16 md:h-20 md:w-20 mr-2 opacity-80 flex-shrink-0"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill={item.color}
              >
                <path d="M10.9999 2.04938L11 5.07088C7.6077 5.55612 5 8.47352 5 12C5 15.866 8.13401 19 12 19C13.5723 19 15.0236 18.4816 16.1922 17.6064L18.3289 19.7428C16.605 21.1536 14.4014 22 12 22C6.47715 22 2 17.5228 2 12C2 6.81468 5.94662 2.55115 10.9999 2.04938ZM21.9506 13.0001C21.7509 15.0111 20.9555 16.8468 19.7433 18.3283L17.6064 16.1922C18.2926 15.2759 18.7595 14.1859 18.9291 13L21.9506 13.0001ZM13.0011 2.04948C17.725 2.51902 21.4815 6.27589 21.9506 10.9999L18.9291 10.9998C18.4905 7.93452 16.0661 5.50992 13.001 5.07103L13.0011 2.04948Z"></path>
              </svg>
            </div>

            <div>
              <h3 style={{ color: item.color }} className="text-xl sm:text-2xl font-bold drop-shadow-sm">
                {item.title}
              </h3>
              <h3 style={{ color: item.color }} className="text-2xl sm:text-3xl font-extrabold drop-shadow-sm">
                {item.num}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
