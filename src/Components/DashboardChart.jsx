import React, { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function DashboardChart({ users, pendingTasks, completedTasks }) {
  const [taskNumbers, setTaskNumbers] = useState([]);

  useEffect(() => {
    setTaskNumbers([
      { title: "Total", value: users.length, color: "#AB00EB" },
      { title: "Completed", value: completedTasks, color: "#22C55E" },
      { title: "Pending", value: pendingTasks, color: "#EF4444" },
      {
        title: "Productivity",
        value:
          users.length === 0
            ? 0
            : Math.round((completedTasks / users.length) * 100),
        color: "#FACC15",
      },
    ]);
  }, [users, completedTasks, pendingTasks]);

  return (
    <div
      id="dashboard-chart"
      className="px-4 md:px-5 flex flex-col items-center justify-center w-full mb-10 md:mb-0"
    >
      {/* Chart Heading */}
      <div className="flex items-center gap-3 cursor-pointer p-2 rounded-md mb-5 w-full flex-wrap">
        <svg
          className="h-8 w-8 flex-shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 0.5C18.3513 0.5 23.5 5.64873 23.5 12C23.5 12.3369 23.4855 12.6704 23.4571 13H21.9506C21.4489 18.0533 17.1853 22 12 22C6.47715 22 2 17.5228 2 12C2 6.81465 5.94668 2.5511 11 2.04938V0.542876C11.3296 0.514488 11.6631 0.5 12 0.5ZM11 4.06189C7.05369 4.55399 4 7.92038 4 12C4 16.4183 7.58172 20 12 20C16.0796 20 19.446 16.9463 19.9381 13H11V4.06189ZM13 2.552V11H21.448C20.9827 6.55197 17.448 3.01732 13 2.552Z"></path>
        </svg>
        <h1 className="text-2xl font-bold tracking-wide flex-shrink-0">Chart</h1>
      </div>

      {/* Responsive Chart Container */}
      <div className="w-full h-64 md:h-80 md:h-[400px] border border-purple-200 rounded-2xl shadow-lg bg-gradient-to-r from-[#fdf6e3]/50 via-[#eaeaff]/50 to-[#f7ecff]/50 p-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={taskNumbers}
              dataKey="value"
              nameKey="title"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {taskNumbers.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default DashboardChart;
