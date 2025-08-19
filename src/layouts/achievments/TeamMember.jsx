export default function TeamMember({ children }) {
  return (
    <div className="w-full bg-white rounded-xl p-5 lg:p-6 mb-6 border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-3 sm:space-y-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 lg:w-12 lg:h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
            <svg
              className="w-5 h-5 lg:w-6 lg:h-6 text-indigo-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-700 text-base lg:text-lg">
            Team Members
          </h3>
        </div>
        <span className="text-sm bg-indigo-100 text-indigo-800 px-3 py-1.5 rounded-full font-medium w-fit">
          5 Active
        </span>
      </div>

      {/* Members Grid */}
      <div className="space-y-4 lg:space-y-5 max-h-56 overflow-y-auto mb-6">
        {children}
      </div>

      {/* Add Member Button */}
      <div className="pt-6 border-t border-gray-200">
        <button className="w-full flex items-center justify-center space-x-3 text-sm lg:text-base text-gray-500 hover:text-indigo-600 transition-colors py-3 rounded-xl border-2 border-dashed border-gray-300 hover:border-indigo-400 hover:bg-indigo-50">
          <svg
            className="w-4 h-4 lg:w-5 lg:h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
          <span>Add Team Member</span>
        </button>
      </div>
    </div>
  );
}
