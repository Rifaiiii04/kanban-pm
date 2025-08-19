export default function Member({
  memberName,
  role,
  status = "online",
  avatar = null,
}) {
  const getStatusColor = (status) => {
    switch (status) {
      case "online":
        return "bg-green-500";
      case "away":
        return "bg-yellow-500";
      case "busy":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getRoleColor = (role) => {
    if (role.toLowerCase().includes("manager"))
      return "bg-blue-100 text-blue-800";
    if (role.toLowerCase().includes("designer"))
      return "bg-purple-100 text-purple-800";
    if (role.toLowerCase().includes("developer"))
      return "bg-green-100 text-green-800";
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="flex items-center space-x-2 lg:space-x-3 p-2 lg:p-3 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group">
      {/* Avatar */}
      <div className="relative flex-shrink-0">
        {avatar ? (
          <img
            src={avatar}
            alt={memberName}
            className="w-8 h-8 lg:w-10 lg:h-10 rounded-full object-cover"
          />
        ) : (
          <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-xs lg:text-sm">
            {getInitials(memberName)}
          </div>
        )}
        {/* Status Indicator */}
        <div
          className={`absolute -bottom-1 -right-1 w-2 h-2 lg:w-3 lg:h-3 ${getStatusColor(
            status
          )} rounded-full border-2 border-white shadow-sm`}
        ></div>
      </div>

      {/* Member Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-gray-800 text-xs lg:text-sm truncate group-hover:text-blue-600 transition-colors">
          {memberName}
        </h3>
        <div className="flex items-center space-x-2 mt-1">
          <span
            className={`text-xs px-2 py-1 rounded-full font-medium ${getRoleColor(
              role
            )} truncate`}
          >
            {role}
          </span>
        </div>
      </div>

      {/* Action Icon */}
      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
        <svg
          className="w-3 h-3 lg:w-4 lg:h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </div>
  );
}
