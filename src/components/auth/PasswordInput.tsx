"use client";

import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

interface PasswordInputProps {
  label?: string;
  placeholder?: string;
  id?: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  error?: string;
}

export default function PasswordInput({
  label = "Password",
  placeholder = "Enter your password",
  id = "password",
  value,
  onChange,
  autoComplete = "current-password",
  error,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full">
      {/* Password label */}
      <label
        htmlFor={id}
        className="mb-2 block text-sm
        font-medium text-slate-200"
      >
        {label}
      </label>

      {/* Password input container */}
      <div className="relative">
        {/* Lock icon */}
        <LockKeyhole
          size={18}
          className="pointer-events-none absolute
          left-4 top-1/2 -translate-y-1/2
          text-slate-500"
        />

        {/* Input field */}
        <input
          id={id}
          name={id}
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full rounded-xl border
          bg-white/5 py-3.5 pl-11 pr-12
          text-sm text-white outline-none
          transition-all duration-300
          placeholder:text-slate-500
          focus:ring-4
          ${
            error
              ? "border-red-500/60 focus:ring-red-500/10"
              : "border-white/10 focus:border-purple-500 focus:ring-purple-500/10"
          }`}
        />

        {/* Show/hide password button */}
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={
            showPassword ? "Hide password" : "Show password"
          }
          className="absolute right-3 top-1/2
          -translate-y-1/2 cursor-pointer
          rounded-lg p-1.5 text-slate-400
          transition-colors duration-200
          hover:bg-white/5 hover:text-purple-400"
        >
          {showPassword ? (
            <EyeOff size={19} />
          ) : (
            <Eye size={19} />
          )}
        </button>
      </div>

      {/* Validation error */}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-2 text-xs text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}