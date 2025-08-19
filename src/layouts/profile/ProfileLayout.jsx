export default function ProfileLayout({ children, isVisible }) {
  return (
    <div
      className={`relative w-full h-full bg-gradient-to-b from-gray-50 to-white rounded-lg shadow-lg shadow-black/10 border border-gray-100 p-2 lg:p-4 transition-all duration-300 ease-in-out ${
        isVisible ? "lg:block" : "lg:hidden"
      }`}
    >
      <div className="w-full">{children}</div>
    </div>
  );
}
