export default function SkillDistribution() {
  const skillData = [
    { skill: "React", count: 4, color: "bg-blue-500" },
    { skill: "JavaScript", count: 5, color: "bg-yellow-500" },
    { skill: "TypeScript", count: 3, color: "bg-blue-600" },
    { skill: "Node.js", count: 2, color: "bg-green-500" },
  ];

  return (
    <div className="w-full bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold text-gray-800">Top Skills</h3>
        <span className="text-xs text-gray-500">Team Skills</span>
      </div>
      
      {/* Simple Skill List */}
      <div className="space-y-2">
        {skillData.map((skill, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${skill.color}`}></div>
              <span className="text-xs text-gray-700">{skill.skill}</span>
            </div>
            <span className="text-xs font-medium text-gray-900">{skill.count}</span>
          </div>
        ))}
      </div>
      
      {/* Simple Progress Bars */}
      <div className="mt-3 space-y-1.5">
        {skillData.map((skill, index) => (
          <div key={index} className="flex items-center space-x-2">
            <span className="text-xs text-gray-500 w-12 truncate">{skill.skill}</span>
            <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${skill.color} transition-all duration-300`}
                style={{ width: `${(skill.count / 5) * 100}%` }}
              ></div>
            </div>
            <span className="text-xs text-gray-500 w-6 text-right">{skill.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
