const STORAGE_BASE = "skill-tracker:members:";
const CURRENT_WS_KEY = "skill-tracker:current-workspace";

function storageKeyFor(workspaceId) {
  if (!workspaceId) return null;
  return STORAGE_BASE + String(workspaceId);
}

function getCurrentWorkspaceId() {
  try {
    return localStorage.getItem(CURRENT_WS_KEY);
  } catch {
    return null;
  }
}

export function getMembers() {
  const ws = getCurrentWorkspaceId();
  return getMembersForWorkspace(ws);
}

export function getMembersForWorkspace(workspaceId) {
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

export function setMembers(list) {
  const ws = getCurrentWorkspaceId();
  const key = storageKeyFor(ws);
  if (!key) return;
  localStorage.setItem(key, JSON.stringify(list));
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("members-updated"));
  }
}

export function addMember(partial) {
  const list = getMembers();
  const id = randomId();
  const member = {
    id,
    name: partial.name || inferNameFromEmail(partial.email) || "Member",
    email: partial.email || "",
    status: partial.status || "online",
  };
  const next = [...list, member];
  setMembers(next);
  return next;
}

function inferNameFromEmail(email) {
  if (!email) return "";
  const at = email.indexOf("@");
  return at > 0 ? email.slice(0, at) : email;
}

function randomId() {
  try {
    return (
      (crypto.randomUUID && crypto.randomUUID()) ||
      Math.random().toString(36).slice(2)
    );
  } catch {
    return Math.random().toString(36).slice(2);
  }
}
