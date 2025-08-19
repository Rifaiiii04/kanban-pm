export default function Sidebar({ active = "home", onNavigate }) {
  const navItem = (key, label, icon) => (
    <button
      onClick={() => onNavigate && onNavigate(key)}
      className={`w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm mb-1 transition-colors ${
        active === key
          ? "bg-blue-600 text-white"
          : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      <span className="w-4 h-4" aria-hidden>
        {icon}
      </span>
      <span>{label}</span>
    </button>
  );

  return (
    <aside className="h-full w-48 bg-white border-r border-gray-200 p-3 hidden md:block">
      <div className="mb-4">
        <h2 className="text-sm font-bold text-gray-800">Kanban PM</h2>
        <p className="text-[11px] text-gray-500">Project Management</p>
      </div>
      <nav>
        {navItem(
          "home",
          "Home",
          <svg
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l9-9 9 9M4 10v10a2 2 0 002 2h12a2 2 0 002-2V10"
            />
          </svg>
        )}
        {navItem(
          "reports",
          "Reports",
          <svg
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 17v-6a2 2 0 012-2h8M9 17H7a2 2 0 01-2-2V7a2 2 0 012-2h4m-2 12v2m8-10v10a2 2 0 01-2 2H9"
            />
          </svg>
        )}
        {/* Project navigation intentionally omitted */}
      </nav>
    </aside>
  );
}
