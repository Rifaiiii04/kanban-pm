import { useState } from "react";
import TaskCard from "./TaskCard";
import members from "../../data/members";
import { addTask, updateTask, deleteTask } from "../../data/taskStore";

export default function KanbanColumn({
  title,
  tasks,
  color,
  count,
  onChanged,
  inputRef,
}) {
  const [newTitle, setNewTitle] = useState("");
  const [isOver, setIsOver] = useState(false);

  const getColorClasses = (color) => {
    switch (color) {
      case "blue":
        return {
          dot: "bg-blue-500",
          badge: "bg-blue-100 text-blue-800",
          taskDot: "bg-blue-400",
        };
      case "yellow":
        return {
          dot: "bg-yellow-500",
          badge: "bg-yellow-100 text-yellow-800",
          taskDot: "bg-yellow-400",
        };
      case "green":
        return {
          dot: "bg-green-500",
          badge: "bg-green-100 text-green-800",
          taskDot: "bg-green-400",
        };
      default:
        return {
          dot: "bg-gray-500",
          badge: "bg-gray-100 text-gray-800",
          taskDot: "bg-gray-400",
        };
    }
  };

  const colors = getColorClasses(color);

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    addTask({ title: newTitle.trim(), status: title });
    setNewTitle("");
    onChanged && onChanged();
    if (inputRef && inputRef.current) inputRef.current.focus();
  };

  const handleAssign = (taskId, assignee) => {
    updateTask(taskId, { assignee });
    onChanged && onChanged();
  };

  const handleEditTitle = (taskId, value) => {
    updateTask(taskId, { title: value });
    onChanged && onChanged();
  };

  const handleDelete = (taskId) => {
    deleteTask(taskId);
    onChanged && onChanged();
  };

  const onDragOver = (e) => {
    e.preventDefault();
    setIsOver(true);
  };
  const onDragLeave = () => setIsOver(false);
  const onDrop = (e) => {
    e.preventDefault();
    setIsOver(false);
    const idStr = e.dataTransfer.getData("text/task-id");
    const id = Number(idStr);
    if (!id) return;
    updateTask(id, { status: title });
    onChanged && onChanged();
  };

  return (
    <div
      className={`bg-gray-50 rounded-lg p-2 lg:p-3 border ${
        isOver ? "border-blue-300" : "border-gray-200"
      } h-full flex flex-col min-h-0`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2 flex-shrink-0">
        <h3 className="font-semibold text-gray-700 text-xs lg:text-sm flex items-center">
          <div className={`w-2 h-2 ${colors.dot} rounded-full mr-1.5`}></div>
          {title}
        </h3>
        <span
          className={`${colors.badge} text-xs font-medium px-2 py-0.5 rounded-full`}
        >
          {count}
        </span>
      </div>

      {/* Quick Add only for To Do */}
      {title === "To Do" && (
        <div className="mb-2 flex gap-2 flex-shrink-0">
          <input
            ref={inputRef}
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="Add a task..."
            className="flex-1 text-xs px-2 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
          <button
            onClick={handleAdd}
            className="text-xs px-2.5 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-md"
          >
            Add
          </button>
        </div>
      )}

      {/* Tasks Area */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1 min-h-0">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            dotColor={colors.taskDot}
            members={members}
            onAssign={(assignee) => handleAssign(task.id, assignee)}
            onEditTitle={(value) => handleEditTitle(task.id, value)}
            onDelete={() => handleDelete(task.id)}
            onDragStart={(e) => {
              e.dataTransfer.effectAllowed = "move";
              e.dataTransfer.setData("text/task-id", String(task.id));
            }}
          />
        ))}

        {tasks.length === 0 && (
          <div className="text-center py-4 text-gray-400">
            <svg
              className="w-6 h-6 mx-auto mb-1 opacity-50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <p className="text-xs">No tasks yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
