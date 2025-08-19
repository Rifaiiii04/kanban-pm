import { useRef, useState } from "react";
import KanbanHeader from "./KanbanHeader";
import KanbanBoard from "./KanbanBoard";
import { getTasks, toCSV } from "../../data/taskStore";

export default function KanbanSection() {
  const [refreshKey, setRefreshKey] = useState(0);
  const newTaskInputRef = useRef(null);

  const handleExport = () => {
    const tasks = getTasks();
    const csv = toCSV(tasks);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tasks.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleChanged = () => setRefreshKey((k) => k + 1);

  return (
    <div className="w-full bg-white rounded-lg shadow-lg mt-16 lg:mt-0 shadow-black/10 border border-gray-100 p-2 lg:p-4">
      <KanbanHeader refreshKey={refreshKey} />
      <KanbanBoard
        refreshKey={refreshKey}
        onChanged={handleChanged}
        newTaskInputRef={newTaskInputRef}
      />
      <div className="mt-3 flex justify-end">
        <button
          onClick={handleExport}
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors"
        >
          Export Report
        </button>
      </div>
    </div>
  );
}
