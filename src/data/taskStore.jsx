import seedTasks from "./tasks";

const STORAGE_BASE = "skill-tracker:tasks:";
const CURRENT_WS_KEY = "skill-tracker:current-workspace";

function storageKeyFor(workspaceId) {
  if (!workspaceId) return null;
  return STORAGE_BASE + String(workspaceId);
}

function getWorkspaceStorageKey() {
  try {
    const id = localStorage.getItem(CURRENT_WS_KEY);
    if (!id) return null;
    return storageKeyFor(id);
  } catch {
    return null;
  }
}

export function getTasks() {
  try {
    const key = getWorkspaceStorageKey();
    if (!key) return [];
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getTasksForWorkspace(workspaceId) {
  try {
    const key = storageKeyFor(workspaceId);
    if (!key) return [];
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function setTasks(tasks) {
  const key = getWorkspaceStorageKey();
  if (!key) return;
  localStorage.setItem(key, JSON.stringify(tasks));
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("tasks-updated"));
  }
}

export function addTask(partial) {
  const tasks = getTasks();
  const maxId = tasks.reduce((m, t) => Math.max(m, Number(t.id || 0)), 0);
  const newTask = {
    id: maxId + 1,
    title: partial.title?.trim() || "Untitled Task",
    status: partial.status || "To Do",
    assignee: partial.assignee || "Unassigned",
  };
  const next = [...tasks, newTask];
  setTasks(next);
  return next;
}

export function updateTask(id, patch) {
  const tasks = getTasks();
  const next = tasks.map((t) => (t.id === id ? { ...t, ...patch } : t));
  setTasks(next);
  return next;
}

export function deleteTask(id) {
  const tasks = getTasks();
  const next = tasks.filter((t) => t.id !== id);
  setTasks(next);
  return next;
}

export function toCSV(tasks) {
  const headers = ["id", "title", "status", "assignee"];
  const rows = tasks.map((t) => [
    t.id,
    escapeCSV(t.title),
    t.status,
    escapeCSV(t.assignee),
  ]);
  return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
}

function escapeCSV(value) {
  if (value == null) return "";
  const str = String(value);
  if (/[",\n]/.test(str)) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}
