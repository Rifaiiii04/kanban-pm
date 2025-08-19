export default function KanbanActions({ onExport }) {
  return (
    <div className="mt-2 flex justify-end">
      <button
        onClick={() => onExport && onExport()}
        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors"
      >
        Export Report
      </button>
    </div>
  );
}
