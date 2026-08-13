import React, { useState } from "react";

function PasswordInput() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full max-w-md bg-gray-900 border border-gray-700 rounded-3xl p-8 shadow-2xl">

      {/* Header */}
      <div className="text-center mb-8">
        <div className="mx-auto w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-3xl mb-4">
          🔐
        </div>

        <h1 className="text-3xl font-bold text-white">
          Create Password
        </h1>

        <p className="text-gray-400 mt-2">
          Enter a secure password below
        </p>
      </div>

      {/* Password Input */}
      <label className="text-gray-300 font-medium">
        Password
      </label>

      <div className="relative mt-2">
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          className="w-full bg-gray-800 text-white border border-gray-600
                     rounded-xl px-4 py-3 pr-20
                     placeholder-gray-500
                     focus:outline-none focus:ring-2
                     focus:ring-indigo-500"
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-2 top-1/2 -translate-y-1/2
                     bg-indigo-600 hover:bg-indigo-700
                     text-white text-sm font-semibold
                     px-3 py-2 rounded-lg transition"
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      {/* Password Status */}
      <div className="mt-5">

        {password.length === 0 ? (
          <p className="text-gray-500 text-sm">
            Enter a password to continue
          </p>
        ) : password.length < 6 ? (
          <p className="text-red-400 text-sm">
            ⚠️ Weak password
          </p>
        ) : password.length < 10 ? (
          <p className="text-yellow-400 text-sm">
            ⚡ Medium password
          </p>
        ) : (
          <p className="text-green-400 text-sm">
            ✓ Strong password
          </p>
        )}

      </div>

      {/* Button */}
      <button
        className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700
                   text-white font-bold py-3 rounded-xl
                   transition duration-200"
      >
        Continue
      </button>

    </div>
  );
}

export default PasswordInput;