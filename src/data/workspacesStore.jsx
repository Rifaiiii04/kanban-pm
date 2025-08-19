const STORAGE_KEY = "skill-tracker:workspaces";
const TASKS_BASE = "skill-tracker:tasks:";
const MEMBERS_BASE = "skill-tracker:members:";
const CURRENT_WS_KEY = "skill-tracker:current-workspace";

export function getWorkspaces() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getCurrentWorkspaceId() {
  try {
    return localStorage.getItem(CURRENT_WS_KEY);
  } catch {
    return null;
  }
}

export function getWorkspaceById(id) {
  const list = getWorkspaces();
  return list.find((w) => String(w.id) === String(id)) || null;
}

export function addWorkspace(name, ownerId) {
  const list = getWorkspaces();
  const id = cryptoRandomId();
  const workspace = {
    id,
    name: name?.trim() || "Untitled Project",
    createdAt: Date.now(),
    ownerId: ownerId || null,
  };
  const next = [workspace, ...list];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function updateWorkspace(id, patch) {
  const list = getWorkspaces();
  const next = list.map((w) => (w.id === id ? { ...w, ...patch } : w));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function deleteWorkspace(id) {
  const list = getWorkspaces();
  const next = list.filter((w) => w.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  try {
    localStorage.removeItem(TASKS_BASE + String(id));
    localStorage.removeItem(MEMBERS_BASE + String(id));
  } catch {}
  return next;
}

function cryptoRandomId() {
  try {
    return (
      (crypto.randomUUID && crypto.randomUUID()) ||
      Math.random().toString(36).slice(2)
    );
  } catch {
    return Math.random().toString(36).slice(2);
  }
}
