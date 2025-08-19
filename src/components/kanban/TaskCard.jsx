export default function TaskCard({
  task,
  dotColor,
  members = [],
  onAssign,
  onDragStart,
  onEditTitle,
  onDelete,
}) {
  return (
    <div
      className="bg-white p-2 rounded-md border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-move flex-shrink-0"
      draggable
      onDragStart={onDragStart}
      title={task.title}
    >
      {/* Title row with actions */}
      <div className="flex items-start justify-between mb-1 gap-2">
        <input
          value={task.title}
          onChange={(e) => onEditTitle && onEditTitle(e.target.value)}
          className="flex-1 text-xs font-medium text-gray-800 leading-tight bg-transparent outline-none"
        />
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onDelete && onDelete()}
            className="text-[10px] px-1.5 py-0.5 rounded bg-red-50 hover:bg-red-100 text-red-700"
            title="Delete task"
            onMouseDown={(e) => e.stopPropagation()}
          >
            Del
          </button>
          <div
            className={`w-1.5 h-1.5 ${dotColor} rounded-full mt-1 flex-shrink-0`}
          />
        </div>
      </div>

      {/* Assignee selector */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] text-gray-500">Assign</span>
        <select
          value={task.assignee || ""}
          onChange={(e) => onAssign && onAssign(e.target.value)}
          className="text-xs border border-gray-300 rounded-md px-1 py-0.5 bg-white max-w-[60%]"
          onClick={(e) => e.stopPropagation()}
        >
          <option value="">Unassigned</option>
          {members.map((m) => (
            <option key={m.id} value={m.name}>
              {m.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
