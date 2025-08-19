import { useEffect, useState } from "react";
import { getTasks } from "../../data/taskStore";
import {
  getCurrentWorkspaceId,
  getWorkspaceById,
} from "../../data/workspacesStore";

export default function KanbanHeader({ refreshKey = 0 }) {
  const [done, setDone] = useState(0);
  const [total, setTotal] = useState(0);
  const [name, setName] = useState("Project");

  useEffect(() => {
    const all = getTasks();
    const d = all.filter((t) => t.status === "Done").length;
    setDone(d);
    setTotal(all.length);
  }, [refreshKey]);

  useEffect(() => {
    const id = getCurrentWorkspaceId();
    const ws = id ? getWorkspaceById(id) : null;
    setName(ws?.name || "Project");
  }, [refreshKey]);

  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="mb-2 flex items-center justify-between">
      <div>
        <h1 className="text-sm lg:text-base font-bold text-gray-800 mb-0.5">
          {name}
        </h1>
        <p className="text-xs text-gray-600">Kanban Board</p>
      </div>

      <div className="text-right" title={`${done} of ${total} tasks done`}>
        <div className="text-base lg:text-lg font-bold text-blue-600">
          {percent}%
        </div>
        <div className="text-xs text-gray-500">Progress</div>
        <div className="w-16 h-1.5 bg-gray-200 rounded-full mt-0.5">
          <div
            className="h-1.5 bg-blue-500 rounded-full"
            style={{ width: `${percent}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
