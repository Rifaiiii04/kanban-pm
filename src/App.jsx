import { useState } from "react";
import Workspace from "./pages/Workspace";
import Home from "./pages/Home";
import Reports from "./pages/Reports";
import Sidebar from "./components/Sidebar";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { isLoggedIn, logoutUser } from "./data/authStore";

export default function App() {
  const [page, setPage] = useState(isLoggedIn() ? "home" : "landing");
  const [activeWorkspaceId, setActiveWorkspaceId] = useState(null);

  const gotoHome = () => setPage("home");

  const handleOpenProject = (workspaceId) => {
    try {
      localStorage.setItem(
        "skill-tracker:current-workspace",
        String(workspaceId || "")
      );
    } catch {}
    setActiveWorkspaceId(workspaceId);
    setPage("project");
  };

  const onLogout = () => {
    logoutUser();
    setPage("landing");
  };

  if (page === "landing") {
    return (
      <Landing
        onLogin={() => setPage("login")}
        onRegister={() => setPage("register")}
      />
    );
  }

  if (page === "login") {
    return (
      <Login
        onLoggedIn={gotoHome}
        onSwitchToRegister={() => setPage("register")}
        onBack={() => setPage("landing")}
      />
    );
  }

  if (page === "register") {
    return (
      <Register
        onLoggedIn={gotoHome}
        onSwitchToLogin={() => setPage("login")}
        onBack={() => setPage("landing")}
      />
    );
  }

  return (
    <div className="App bg-gray-100 w-screen h-screen">
      <div className="w-full h-full flex">
        {page === "home" || page === "reports" ? (
          <Sidebar active={page} onNavigate={setPage} />
        ) : null}
        <main className="flex-1 overflow-y-auto p-3">
          {page !== "project" && (
            <div className="flex justify-end mb-2">
              <button
                onClick={onLogout}
                className="text-xs px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-700"
              >
                Logout
              </button>
            </div>
          )}
          {page === "home" && <Home onOpenProject={handleOpenProject} />}
          {page === "reports" && <Reports />}
          {page === "project" && (
            <Workspace
              key={activeWorkspaceId || "default"}
              onBack={() => setPage("home")}
            />
          )}
        </main>
      </div>
    </div>
  );
}
