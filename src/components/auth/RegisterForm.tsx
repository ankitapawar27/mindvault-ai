"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import {
  User,
  Mail,
  ArrowRight,
  CircleAlert,
  Check,
  Circle,
  LoaderCircle,
} from "lucide-react";

import PasswordInput from "./PasswordInput";
import GoogleButton from "./GoogleButton";
import { createClient } from "@/lib/supabase/client";

export default function RegisterForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Password requirements
  const requirements = [
    {
      label: "At least 8 characters",
      valid: password.length >= 8,
    },
    {
      label: "Uppercase letter",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "Lowercase letter",
      valid: /[a-z]/.test(password),
    },
    {
      label: "One number",
      valid: /[0-9]/.test(password),
    },
    {
      label: "Special character",
      valid: /[^A-Za-z0-9\s]/.test(password),
    },
  ];

  const strength = requirements.filter(
    (item) => item.valid
  ).length;

  const strengthLabel = [
    "Very weak",
    "Very weak",
    "Weak",
    "Fair",
    "Good",
    "Strong",
  ];

  const strengthColor = [
    "bg-red-500",
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-400",
    "bg-blue-400",
    "bg-emerald-400",
  ];

  const strengthText = [
    "text-red-400",
    "text-red-400",
    "text-orange-400",
    "text-yellow-400",
    "text-blue-400",
    "text-emerald-400",
  ];

  const inputStyle = `
    w-full rounded-xl border border-white/10
    bg-white/5 py-3 pl-11 pr-4
    text-sm text-white outline-none
    transition-all duration-300
    placeholder:text-slate-500
    focus:border-purple-500
    focus:ring-4 focus:ring-purple-500/10
  `;

  async function handleRegister(
  event: FormEvent<HTMLFormElement>
) {
  event.preventDefault();

  setError("");

  if (!fullName.trim()) {
    setError("Please enter your full name.");
    return;
  }

  if (!email.trim()) {
    setError("Please enter your email address.");
    return;
  }

  if (strength < 5) {
    setError("Please meet all password requirements.");
    return;
  }

  if (password !== confirmPassword) {
    setError("Passwords do not match.");
    return;
  }

  if (isLoading) return;

  setIsLoading(true);

  try {
    const supabase = createClient();

    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password: password,

      options: {
        data: {
          full_name: fullName.trim(),
        },

        emailRedirectTo:
          `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
      return;
    }

    // If email confirmation is disabled
    if (data.session) {
      window.location.replace("/");
      return;
    }

    // Store email temporarily for verification page
    sessionStorage.setItem(
      "verificationEmail",
      email.trim().toLowerCase()
    );

    // Redirect to email verification
    window.location.replace("/verify-email");

  } catch {
    setError(
      "Something went wrong. Please try again."
    );
  } finally {
    setIsLoading(false);
  }
}

  return (
    <div className="w-full">
      {/* Heading */}
      <div className="mb-6 text-center">
        <h1
          className="text-3xl font-bold
          tracking-tight text-white"
        >
          Create account
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Start building your AI knowledge workspace
        </p>
      </div>

      {/* Google registration */}
      <GoogleButton />

      {/* Divider */}
      <div className="my-5 flex items-center gap-4">
        <div className="h-px flex-1 bg-white/10" />

        <span
          className="text-xs font-medium
          tracking-wide text-slate-400"
        >
          OR SIGN UP WITH EMAIL
        </span>

        <div className="h-px flex-1 bg-white/10" />
      </div>

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="mb-4 flex items-center gap-3
          rounded-xl border border-red-500/20
          bg-red-500/10 px-4 py-3
          text-sm text-red-300"
        >
          <CircleAlert size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Registration form */}
      <form
        onSubmit={handleRegister}
        className="space-y-4"
      >
        {/* Full name */}
        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block text-sm
            font-medium text-slate-200"
          >
            Full name
          </label>

          <div className="relative">
            <User
              size={18}
              className="pointer-events-none
              absolute left-4 top-1/2
              -translate-y-1/2 text-slate-500"
            />

            <input
              id="fullName"
              name="fullName"
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setError("");
              }}
              placeholder="Enter your full name"
              autoComplete="name"
              maxLength={100}
              required
              className={inputStyle}
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm
            font-medium text-slate-200"
          >
            Email address
          </label>

          <div className="relative">
            <Mail
              size={18}
              className="pointer-events-none
              absolute left-4 top-1/2
              -translate-y-1/2 text-slate-500"
            />

            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="Enter your email"
              autoComplete="email"
              required
              className={inputStyle}
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <PasswordInput
            id="password"
            label="Password"
            placeholder="Create a password"
            value={password}
            autoComplete="new-password"
            onChange={(value) => {
              setPassword(value);
              setError("");
            }}
          />

          {/* Live password strength */}
          {password.length > 0 && (
            <div className="mt-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Password strength
                </span>

                <span
                  className={`text-xs font-medium
                  ${strengthText[strength]}`}
                >
                  {strengthLabel[strength]}
                </span>
              </div>

              {/* Strength bars */}
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div
                    key={level}
                    className={`h-1 flex-1 rounded-full
                    transition-all duration-300
                    ${
                      level <= strength
                        ? strengthColor[strength]
                        : "bg-white/10"
                    }`}
                  />
                ))}
              </div>

              {/* Password requirements */}
              <div
                className="mt-3 grid grid-cols-1
                gap-2 sm:grid-cols-2"
              >
                {requirements.map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center
                    gap-1.5 text-xs
                    transition-colors duration-300
                    ${
                      item.valid
                        ? "text-emerald-400"
                        : "text-slate-400"
                    }`}
                  >
                    {item.valid ? (
                      <Check size={13} />
                    ) : (
                      <Circle size={10} />
                    )}

                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Confirm password */}
        <div>
          <PasswordInput
            id="confirmPassword"
            label="Confirm password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            autoComplete="new-password"
            onChange={(value) => {
              setConfirmPassword(value);
              setError("");
            }}
            error={
              confirmPassword &&
              password !== confirmPassword
                ? "Passwords do not match."
                : undefined
            }
          />

          {confirmPassword &&
            password === confirmPassword && (
              <p
                className="mt-2 flex items-center
                gap-1.5 text-xs text-emerald-400"
              >
                <Check size={14} />
                Passwords match
              </p>
            )}
        </div>

        {/* Create account button */}
        <button
          type="submit"
          disabled={isLoading}
          className="group flex w-full
          cursor-pointer items-center
          justify-center gap-2 rounded-xl
          bg-linear-to-r from-purple-500
          to-violet-700 py-3.5
          text-sm font-semibold text-white
          shadow-lg shadow-purple-900/25
          transition-all duration-300
          hover:-translate-y-0.5
          hover:shadow-xl
          hover:shadow-purple-700/30
          hover:brightness-110
          active:translate-y-0
          disabled:cursor-not-allowed
          disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <LoaderCircle
                size={19}
                className="animate-spin"
              />
              Creating account...
            </>
          ) : (
            <>
              Create account

              <ArrowRight
                size={18}
                className="transition-transform
                duration-300
                group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </form>

      {/* Login link */}
      <div
        className="mt-6 border-t
        border-white/10 pt-5 text-center"
      >
        <p className="text-sm text-slate-400">
          Already have an account?{" "}

          <Link
            href="/login"
            className="font-semibold
            text-purple-400
            transition-colors duration-300
            hover:text-purple-300
            hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}