export default function Progress({
  className,
  progress,
  targetProgress,
  title = "Progress",
}) {
  const getProgressColor = (progress) => {
    if (progress >= 80) return "bg-green-500";
    if (progress >= 60) return "bg-blue-500";
    if (progress >= 40) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getProgressText = (progress) => {
    if (progress >= 80) return "Excellent!";
    if (progress >= 60) return "Good Progress";
    if (progress >= 40) return "Keep Going";
    return "Need Focus";
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 space-y-3 sm:space-y-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 lg:w-12 lg:h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <svg
              className="w-5 h-5 lg:w-6 lg:h-6 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-700 text-base lg:text-lg">
            {title}
          </h3>
        </div>
        <div className="text-left sm:text-right">
          <div className="text-xl lg:text-2xl font-bold text-gray-800">
            {progress}%
          </div>
          <div className="text-sm text-gray-500">of {targetProgress}%</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full mb-6">
        <div className="w-full h-3 lg:h-4 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full ${getProgressColor(
              progress
            )} rounded-full transition-all duration-500 ease-out ${className}`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Progress Status */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
        <span
          className={`text-sm font-medium px-3 py-2 rounded-full w-fit ${
            progress >= 80
              ? "bg-green-100 text-green-800"
              : progress >= 60
              ? "bg-blue-100 text-blue-800"
              : progress >= 40
              ? "bg-yellow-100 text-yellow-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {getProgressText(progress)}
        </span>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
          <span className="text-sm text-gray-500">Updated recently</span>
        </div>
      </div>
    </div>
  );
}
