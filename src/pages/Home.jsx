import { useEffect, useMemo, useState } from "react";
import {
  addWorkspace,
  getWorkspaces,
  updateWorkspace,
  deleteWorkspace,
} from "../data/workspacesStore";
import { getTasksForWorkspace } from "../data/taskStore";
import { getMembersForWorkspace } from "../data/membersStore";
import { getCurrentUser } from "../data/authStore";

const DUMMY_PROJECTS = [
  { id: "p1", name: "Marketing Website" },
  { id: "p2", name: "Mobile App MVP" },
  { id: "p3", name: "Internal Tools" },
];

export default function Home({ onOpenProject }) {
  const [workspaces, setWorkspaces] = useState([]);
  const [name, setName] = useState("");
  const [creatingId, setCreatingId] = useState(null);
  const [version, setVersion] = useState(0);
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");

  const user = getCurrentUser();
  const userId = user?.id || null;

  // Edit/Delete modal state
  const [showEditModal, setShowEditModal] = useState(false);
  const [editName, setEditName] = useState("");
  const [editTarget, setEditTarget] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    setWorkspaces(getWorkspaces());
    const mHandler = () => {
      // trigger re-render of cards counts
      setWorkspaces(getWorkspaces());
    };
    window.addEventListener("members-updated", mHandler);
    window.addEventListener("tasks-updated", mHandler);
    return () => {
      window.removeEventListener("members-updated", mHandler);
      window.removeEventListener("tasks-updated", mHandler);
    };
  }, [version]);

  const handleCreate = () => {
    if (!name.trim()) return;
    const next = addWorkspace(name.trim(), userId);
    setWorkspaces(next);
    setName("");
    setVersion((v) => v + 1);
  };

  const handleCreateFromDummy = async (projectName) => {
    setCreatingId(projectName);
    await new Promise((r) => setTimeout(r, 800));
    const next = addWorkspace(projectName, userId);
    setWorkspaces(next);
    setCreatingId(null);
    const created = next.find(
      (w) => w.name === projectName && w.ownerId === userId
    );
    if (created) {
      try {
        localStorage.setItem(
          "skill-tracker:current-workspace",
          String(created.id)
        );
      } catch {}
      onOpenProject && onOpenProject(created.id);
    }
  };

  const openExisting = (id) => {
    try {
      localStorage.setItem("skill-tracker:current-workspace", String(id));
    } catch {}
    onOpenProject && onOpenProject(id);
  };

  const visible = useMemo(() => {
    const mineOnly = workspaces.filter((w) => w.ownerId === userId);
    const q = query.trim().toLowerCase();
    if (!q) return mineOnly;
    return mineOnly.filter((w) => w.name.toLowerCase().includes(q));
  }, [workspaces, userId, query]);

  const getMemberCount = (workspaceId) => {
    const members = getMembersForWorkspace(workspaceId);
    return members.length;
  };

  const openEditModal = (w) => {
    setEditTarget(w);
    setEditName(w.name);
    setShowEditModal(true);
  };

  const confirmRename = () => {
    if (!editTarget || !editName.trim()) return;
    const next = updateWorkspace(editTarget.id, { name: editName.trim() });
    setWorkspaces(next);
    setShowEditModal(false);
    setEditTarget(null);
    setEditName("");
    setVersion((v) => v + 1);
  };

  const openDeleteModal = (w) => {
    setDeleteTarget(w);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    const next = deleteWorkspace(deleteTarget.id);
    setWorkspaces(next);
    setShowDeleteModal(false);
    setDeleteTarget(null);
    setVersion((v) => v + 1);
  };

  const createViaModal = async () => {
    if (!name.trim()) return;
    const next = addWorkspace(name.trim(), userId);
    setWorkspaces(next);
    const created = next.find(
      (w) => w.name === name.trim() && w.ownerId === userId
    );
    setShowModal(false);
    setName("");
    setInviteEmail("");
    if (created) {
      try {
        localStorage.setItem(
          "skill-tracker:current-workspace",
          String(created.id)
        );
      } catch {}
      onOpenProject && onOpenProject(created.id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 relative">
      <div className="container mx-auto px-3 lg:px-4 py-6 lg:py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-lg lg:text-2xl font-bold text-gray-800">
              Projects
            </h1>
            <p className="text-xs lg:text-sm text-gray-600">
              Create and manage your projects
            </p>
          </div>
          <div className="w-64 hidden sm:block">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>
        </div>

        {/* Quick start templates */}
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-gray-700 mb-2">
            Quick start
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {DUMMY_PROJECTS.map((p) => (
              <button
                key={p.id}
                onClick={() => handleCreateFromDummy(p.name)}
                className="bg-white border border-gray-200 rounded-lg p-3 text-left hover:shadow-md transition relative"
                disabled={creatingId === p.name}
              >
                <div className="text-sm font-medium text-gray-800 mb-1">
                  {p.name}
                </div>
                <div className="text-xs text-gray-500">
                  Create a Kanban project
                </div>
                {creatingId === p.name && (
                  <span className="absolute inset-0 bg-white/60 flex items-center justify-center text-xs text-gray-600">
                    Creating...
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Grid list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
          {visible.map((w) => {
            const tasks = getTasksForWorkspace(w.id);
            const taskCount = tasks.length;
            const memberCount = getMemberCount(w.id);
            return (
              <div
                key={w.id}
                className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-800 truncate">
                    {w.name}
                  </h3>
                  <span className="text-[10px] text-gray-500">
                    {new Date(w.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-3">
                  {memberCount} members • {taskCount} tasks
                </p>
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => openExisting(w.id)}
                    className="text-xs px-2 py-1 rounded bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Open
                  </button>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(w)}
                      className="text-xs px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-700"
                    >
                      Rename
                    </button>
                    <button
                      onClick={() => openDeleteModal(w)}
                      className="text-xs px-2 py-1 rounded bg-red-100 hover:bg-red-200 text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {visible.length === 0 && (
            <div className="col-span-full text-center text-gray-500 text-sm py-10">
              No projects found.
            </div>
          )}
        </div>
      </div>

      {/* Floating create button */}
      <button
        onClick={() => setShowModal(true)}
        className="fixed right-6 bottom-6 w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xl shadow-lg"
        aria-label="Create project"
        title="Create project"
      >
        +
      </button>

      {/* Create project modal */}
      {showModal && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setShowModal(false)}
          />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-white rounded-lg shadow-xl border border-gray-200">
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-800">
                  Create Project
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-1 rounded hover:bg-gray-100"
                  aria-label="Close"
                >
                  <svg
                    className="w-4 h-4 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Project name
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Website Redesign"
                    className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Invite (optional)
                  </label>
                  <input
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  onClick={createViaModal}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-2 rounded-md"
                >
                  Create
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rename modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setShowEditModal(false)}
          />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-white rounded-lg shadow-xl border border-gray-200">
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-800">
                  Rename Project
                </h3>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="p-1 rounded hover:bg-gray-100"
                  aria-label="Close"
                >
                  <svg
                    className="w-4 h-4 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    New name
                  </label>
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Project name"
                    className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowEditModal(false)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium px-3 py-2 rounded-md"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmRename}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-2 rounded-md"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setShowDeleteModal(false)}
          />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-white rounded-lg shadow-xl border border-gray-200">
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-800">
                  Delete Project
                </h3>
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="p-1 rounded hover:bg-gray-100"
                  aria-label="Close"
                >
                  <svg
                    className="w-4 h-4 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div className="p-4 space-y-3">
                <p className="text-sm text-gray-700">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold">{deleteTarget?.name}</span>?
                  This will remove local tasks and members for this project.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium px-3 py-2 rounded-md"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmDelete}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-3 py-2 rounded-md"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
