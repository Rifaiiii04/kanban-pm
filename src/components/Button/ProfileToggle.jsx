export default function ProfileToggle({ isVisible, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-gray-600 hover:text-gray-800 p-2.5 rounded-lg shadow-xl border border-gray-200 transition-all duration-200 backdrop-blur-sm"
      aria-label={isVisible ? "Hide Profile" : "Show Profile"}
    >
      {isVisible ? (
        <svg
          className="w-4 h-4"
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
      ) : (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      )}
      <span className="ml-2 text-sm font-medium">
        {isVisible ? "Hide Profile" : "Show Profile"}
      </span>
    </button>
  );
}
