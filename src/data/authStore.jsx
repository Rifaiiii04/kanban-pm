const USERS_KEY = "skill-tracker:users";
const CURRENT_USER_KEY = "skill-tracker:current-user";

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function writeUsers(list) {
  localStorage.setItem(USERS_KEY, JSON.stringify(list));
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

export function getCurrentUser() {
  try {
    const id = localStorage.getItem(CURRENT_USER_KEY);
    if (!id) return null;
    const users = readUsers();
    return users.find((u) => String(u.id) === String(id)) || null;
  } catch {
    return null;
  }
}

export function isLoggedIn() {
  return !!getCurrentUser();
}

export function registerUser({ name, email, password }) {
  const users = readUsers();
  const exists = users.some(
    (u) => u.email.toLowerCase() === String(email).toLowerCase()
  );
  if (exists) throw new Error("Email already registered");
  const user = {
    id: randomId(),
    name: name?.trim() || "User",
    email: String(email).toLowerCase(),
    password: String(password),
  };
  writeUsers([user, ...users]);
  localStorage.setItem(CURRENT_USER_KEY, String(user.id));
  return user;
}

export function loginUser({ email, password }) {
  const users = readUsers();
  const user = users.find(
    (u) =>
      u.email.toLowerCase() === String(email).toLowerCase() &&
      u.password === String(password)
  );
  if (!user) throw new Error("Invalid credentials");
  localStorage.setItem(CURRENT_USER_KEY, String(user.id));
  return user;
}

export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}
