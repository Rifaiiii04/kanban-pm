export default function RoleSummary() {
  const roleData = [
    { role: "Frontend", count: 3, color: "bg-blue-500" },
    { role: "Backend", count: 2, color: "bg-green-500" },
    { role: "Designer", count: 1, color: "bg-purple-500" },
    { role: "Product", count: 1, color: "bg-orange-500" },
  ];

  const totalMembers = roleData.reduce((sum, role) => sum + role.count, 0);

  return (
    <div className="w-full bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold text-gray-800">Roles</h3>
        <span className="text-xs text-gray-500">{totalMembers} total</span>
      </div>
      
      {/* Simple Role List */}
      <div className="space-y-2">
        {roleData.map((role, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${role.color}`}></div>
              <span className="text-xs text-gray-700">{role.role}</span>
            </div>
            <span className="text-xs font-medium text-gray-900">{role.count}</span>
          </div>
        ))}
      </div>
      
      {/* Simple Progress Bar */}
      <div className="mt-3">
        <div className="flex h-1.5 bg-gray-200 rounded-full overflow-hidden">
          {roleData.map((role, index) => (
            <div
              key={index}
              className={`h-full ${role.color}`}
              style={{ width: `${(role.count / totalMembers) * 100}%` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
