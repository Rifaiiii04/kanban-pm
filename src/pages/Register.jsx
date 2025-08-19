import { useState } from "react";
import { registerUser } from "../data/authStore";

export default function Register({ onLoggedIn, onSwitchToLogin, onBack }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    setError("");
    try {
      registerUser({ name, email, password });
      onLoggedIn && onLoggedIn();
    } catch (err) {
      setError(err.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <form
        onSubmit={submit}
        className="w-full max-w-sm bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
      >
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-lg font-bold text-gray-800">Create account</h1>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="text-[11px] text-gray-600 hover:text-gray-900"
              aria-label="Back to landing"
            >
              Back
            </button>
          )}
        </div>
        {error && <div className="text-xs text-red-600 mb-2">{error}</div>}
        <label className="block text-xs text-gray-700 mb-1">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md mb-3"
          placeholder="Your name"
        />
        <label className="block text-xs text-gray-700 mb-1">Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md mb-3"
          placeholder="email@example.com"
        />
        <label className="block text-xs text-gray-700 mb-1">Password</label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md mb-3"
          placeholder="••••••••"
        />
        <button
          type="submit"
          className="w-full px-3 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium"
        >
          Register
        </button>
        <div className="text-xs text-gray-600 mt-3 text-center">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-blue-600 hover:underline"
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
}
