import { useMemo } from "react";
import { getWorkspaces } from "../data/workspacesStore";
import { getTasksForWorkspace } from "../data/taskStore";
import { getMembersForWorkspace } from "../data/membersStore";

export default function Reports() {
  const data = useMemo(() => {
    const projects = getWorkspaces();
    const rows = projects.map((p) => {
      const tasks = getTasksForWorkspace(p.id);
      const members = getMembersForWorkspace(p.id);
      const todo = tasks.filter((t) => t.status === "To Do").length;
      const inProgress = tasks.filter((t) => t.status === "In Progress").length;
      const done = tasks.filter((t) => t.status === "Done").length;
      return {
        id: p.id,
        name: p.name,
        members: members.length,
        tasks: tasks.length,
        todo,
        inProgress,
        done,
      };
    });
    const totals = rows.reduce(
      (acc, r) => ({
        projects: acc.projects + 1,
        members: acc.members + r.members,
        tasks: acc.tasks + r.tasks,
        todo: acc.todo + r.todo,
        inProgress: acc.inProgress + r.inProgress,
        done: acc.done + r.done,
      }),
      { projects: 0, members: 0, tasks: 0, todo: 0, inProgress: 0, done: 0 }
    );
    return { rows, totals };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-3 lg:px-4 py-6 lg:py-10">
        <h1 className="text-lg lg:text-2xl font-bold text-gray-800 mb-4">
          Reports
        </h1>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <Stat label="Projects" value={data.totals.projects} />
          <Stat label="Members" value={data.totals.members} />
          <Stat label="Tasks" value={data.totals.tasks} />
        </div>

        {/* Breakdown */}
        <div className="bg-white rounded-lg border border-gray-200 p-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-600">
                <th className="py-2 pr-2">Project</th>
                <th className="py-2 pr-2">Members</th>
                <th className="py-2 pr-2">Tasks</th>
                <th className="py-2 pr-2">To Do</th>
                <th className="py-2 pr-2">In Progress</th>
                <th className="py-2 pr-2">Done</th>
              </tr>
            </thead>
            <tbody>
              {data.rows.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="py-2 pr-2 text-gray-800">{r.name}</td>
                  <td className="py-2 pr-2">{r.members}</td>
                  <td className="py-2 pr-2">{r.tasks}</td>
                  <td className="py-2 pr-2">{r.todo}</td>
                  <td className="py-2 pr-2">{r.inProgress}</td>
                  <td className="py-2 pr-2">{r.done}</td>
                </tr>
              ))}
              {data.rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-gray-500">
                    No data yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3 text-center">
      <div className="text-xl font-bold text-gray-800">{value}</div>
      <div className="text-xs text-gray-600">{label}</div>
    </div>
  );
}
