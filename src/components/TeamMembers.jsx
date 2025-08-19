import { useEffect, useState } from "react";
import InviteMemberModal from "./InviteMemberModal";
import { getMembers, addMember } from "../data/membersStore";

export default function TeamMembers({ currentUser = null }) {
  // Default current user (viewer) remains for avatar highlight; members list comes from store
  const defaultCurrentUser = {
    id: "viewer",
    name: "You",
    role: "",
    status: "online",
  };

  const user = currentUser || defaultCurrentUser;

  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const projectLink = window.location.origin + "/invite/skill-tracker";

  const [teamMembers, setTeamMembers] = useState([]);

  useEffect(() => {
    const refresh = () => setTeamMembers(getMembers());
    refresh();
    const handler = () => refresh();
    window.addEventListener("members-updated", handler);
    return () => window.removeEventListener("members-updated", handler);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "online":
        return "bg-green-500";
      case "away":
        return "bg-yellow-500";
      case "offline":
        return "bg-gray-400";
      default:
        return "bg-gray-400";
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

  const getAvatarColor = (name) => {
    const colors = [
      "bg-blue-500",
      "bg-green-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-indigo-500",
      "bg-red-500",
      "bg-yellow-500",
      "bg-teal-500",
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <div className="w-full bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold text-gray-800">Team Members</h3>
        <span className="text-xs text-gray-500">
          {teamMembers.length + 1} members
        </span>
      </div>

      {/* Profile Pictures Container with Overflow Scroll */}
      <div className="max-h-24 overflow-y-auto pr-2">
        <div className="flex flex-wrap items-center gap-2">
          {/* Current User Profile Picture */}
          <div className="relative flex-shrink-0">
            <div
              className={`w-10 h-10 rounded-full ${getAvatarColor(
                user.name
              )} flex items-center justify-center text-white text-sm font-semibold border-2 border-blue-200 cursor-default`}
              title={`${user.name} (You)`}
            >
              {getInitials(user.name)}
            </div>
            <div
              className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(
                user.status
              )}`}
            ></div>
          </div>

          {/* Team Members Profile Pictures */}
          {teamMembers.map((member) => (
            <div key={member.id} className="relative flex-shrink-0">
              <div
                className={`w-10 h-10 rounded-full ${getAvatarColor(
                  member.name
                )} flex items-center justify-center text-white text-sm font-semibold hover:scale-110 transition-transform cursor-pointer`}
                title={member.name}
              >
                {getInitials(member.name)}
              </div>
              <div
                className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(
                  member.status
                )}`}
              ></div>
            </div>
          ))}

          {/* Add Member Button */}
          <button
            onClick={() => setIsInviteOpen(true)}
            className="w-10 h-10 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 hover:border-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
            aria-label="Invite member"
            title="Invite member"
          >
            <svg
              className="w-5 h-5"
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
          </button>
        </div>
      </div>

      <InviteMemberModal
        isOpen={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        projectLink={projectLink}
        onInvite={(email) => addMember({ email })}
      />
    </div>
  );
}
