import { useEffect, useState } from "react";
import KanbanColumn from "./KanbanColumn";
import { getTasks } from "../../data/taskStore";

export default function KanbanBoard({
  refreshKey = 0,
  onChanged,
  newTaskInputRef,
}) {
  const [tasks, setLocalTasks] = useState([]);

  useEffect(() => {
    setLocalTasks(getTasks());
  }, [refreshKey]);

  const handleChanged = () => {
    onChanged && onChanged();
  };

  const todo = tasks.filter((t) => t.status === "To Do");
  const inProgress = tasks.filter((t) => t.status === "In Progress");
  const done = tasks.filter((t) => t.status === "Done");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-4 h-[620px] md:h-[320px] min-h-0">
      <KanbanColumn
        title="To Do"
        tasks={todo}
        color="blue"
        count={todo.length}
        onChanged={handleChanged}
        inputRef={newTaskInputRef}
      />
      <KanbanColumn
        title="In Progress"
        tasks={inProgress}
        color="yellow"
        count={inProgress.length}
        onChanged={handleChanged}
      />
      <KanbanColumn
        title="Done"
        tasks={done}
        color="green"
        count={done.length}
        onChanged={handleChanged}
      />
    </div>
  );
}
