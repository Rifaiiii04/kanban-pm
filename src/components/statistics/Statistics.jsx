import { useEffect, useState } from "react";
import DonutChart from "../DonutChart/DonutChart";
import { getTasks } from "../../data/taskStore";

export default function Statistics() {
  const [counts, setCounts] = useState({ todo: 0, inProgress: 0, done: 0 });

  const recompute = () => {
    const tasks = getTasks();
    const todo = tasks.filter((t) => t.status === "To Do").length;
    const inProgress = tasks.filter((t) => t.status === "In Progress").length;
    const done = tasks.filter((t) => t.status === "Done").length;
    setCounts({ todo, inProgress, done });
  };

  useEffect(() => {
    recompute();
    const handler = () => recompute();
    window.addEventListener("tasks-updated", handler);
    return () => window.removeEventListener("tasks-updated", handler);
  }, []);

  const total = counts.todo + counts.inProgress + counts.done;

  return (
    <div className="w-full h-52">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 space-y-1 sm:space-y-0">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 lg:w-8 lg:h-8 bg-purple-100 rounded-md flex items-center justify-center">
            <svg
              className="w-3 h-3 lg:w-4 lg:h-4 text-purple-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-700 text-xs lg:text-sm">
            Task Overview
          </h3>
        </div>
        <div className="text-left sm:text-right">
          <div className="text-base lg:text-lg font-bold text-gray-800">
            {total}
          </div>
          <div className="text-xs text-gray-500">Total Tasks</div>
        </div>
      </div>

      {/* Chart */}
      <div className="flex justify-center mb-3">
        <div className="w-20 h-20 lg:w-52 lg:h-52">
          <DonutChart
            todo={counts.todo}
            inProgress={counts.inProgress}
            done={counts.done}
          />
        </div>
      </div>
    </div>
  );
}
