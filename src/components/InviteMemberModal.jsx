import { useEffect, useState } from "react";

export default function InviteMemberModal({
  isOpen,
  onClose,
  projectLink,
  onInvite,
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setEmail("");
      setStatus("");
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleInvite = async () => {
    setStatus("");
    if (!email || !email.includes("@")) {
      setStatus("Masukkan email yang valid.");
      return;
    }
    try {
      await Promise.resolve();
      onInvite && onInvite(email);
      setStatus("Undangan terkirim.");
      setEmail("");
    } catch (err) {
      setStatus("Gagal mengirim undangan.");
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(projectLink);
      setStatus("Tautan disalin.");
    } catch (err) {
      setStatus("Gagal menyalin tautan.");
    }
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white rounded-lg shadow-xl border border-gray-200">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-800">
              Invite Team Member
            </h3>
            <button
              onClick={onClose}
              aria-label="Close"
              className="p-1 rounded hover:bg-gray-100"
            >
              <svg
                className="w-4 h-4 text-gray-600"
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
            </button>
          </div>
          <div className="p-4 space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleInvite}
                className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-2 rounded-md"
              >
                Kirim Undangan
              </button>
            </div>

            <div className="pt-2 border-t border-gray-200">
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Atau salin tautan proyek
              </label>
              <div className="flex items-center gap-2">
                <input
                  readOnly
                  value={projectLink}
                  className="flex-1 text-xs px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                />
                <button
                  onClick={handleCopy}
                  className="whitespace-nowrap bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-medium px-3 py-2 rounded-md border border-gray-300"
                >
                  Salin Link
                </button>
              </div>
            </div>

            {status && <div className="text-xs text-gray-600">{status}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
