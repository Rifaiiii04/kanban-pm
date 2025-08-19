import { useState } from "react";
import Profile from "../components/Profile";
import ProfileLayout from "../layouts/profile/ProfileLayout";
import Statistics from "../components/statistics/Statistics";
import StatisticsLayout from "../layouts/statistics/StatisticLayout";
import { KanbanSection } from "../components/kanban";
import ProfileToggle from "../components/Button/ProfileToggle";
import DesktopProfileToggle from "../components/Button/DesktopProfileToggle";
import TeamMembers from "../components/TeamMembers";

export default function Home({ onBack }) {
  const [isProfileVisible, setIsProfileVisible] = useState(true);

  const toggleProfile = () => {
    setIsProfileVisible(!isProfileVisible);
  };

  const ProfileContent = (
    <ProfileLayout isVisible={true}>
      <Profile />
      <StatisticsLayout>
        <Statistics />
      </StatisticsLayout>
      <div className="mt-4">
        <TeamMembers />
      </div>
    </ProfileLayout>
  );

  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Fixed Back button (now right) */}
      <button
        onClick={onBack}
        className="fixed top-4 right-4 z-50 inline-flex items-center gap-1 text-xs px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-700"
      >
        <svg
          className="w-3 h-3"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back
      </button>

      {/* Mobile Profile Toggle moved to top-left */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <ProfileToggle isVisible={isProfileVisible} onToggle={toggleProfile} />
      </div>

      {/* Mobile Off-canvas Profile */}
      {isProfileVisible && (
        <div className="lg:hidden">
          <div className="fixed inset-0 z-40" onClick={toggleProfile}>
            <div className="absolute inset-0 bg-black/40" />
          </div>
          <div className="fixed inset-y-0 left-0 z-50 w-80 max-w-[85%] bg-white shadow-xl border-r border-gray-200 overflow-y-auto p-3">
            {ProfileContent}
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="container mx-auto px-3 lg:px-4 py-3 lg:py-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {/* Desktop Profile Column */}
          <div
            className={`${
              isProfileVisible ? "hidden lg:block" : "hidden"
            } xl:col-span-1 lg:col-span-1 order-1 lg:order-1 transition-all duration-300 ease-in-out`}
          >
            {ProfileContent}
          </div>

          {/* Content Section */}
          <div
            className={`order-2 lg:order-2 transition-all duration-300 ease-in-out ${
              isProfileVisible
                ? "xl:col-span-3 lg:col-span-2"
                : "xl:col-span-4 lg:col-span-3"
            }`}
          >
            <KanbanSection />
          </div>
        </div>

        {/* Desktop Toggle Button (offset to avoid Back) */}
        <div className="hidden lg:block fixed top-4 right-16 z-50">
          <DesktopProfileToggle
            isVisible={isProfileVisible}
            onToggle={toggleProfile}
          />
        </div>
      </div>
    </div>
  );
}
