"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import {
  LockKeyhole,
  ArrowRight,
  ArrowLeft,
  CircleCheck,
  CircleAlert,
  Check,
  Circle,
} from "lucide-react";

import AuthLayout from "@/components/auth/AuthLayout";
import PasswordInput from "@/components/auth/PasswordInput";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [error, setError] = useState("");
  const [showPreview, setShowPreview] = useState(false);
const [isLoading, setIsLoading] = useState(false);
const [logoutWarning, setLogoutWarning] = useState(false);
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

  async function handleSubmit(
  event: FormEvent<HTMLFormElement>
) {
  event.preventDefault();

  setError("");

  if (isLoading) return;

  if (strength < 5) {
    setError("Please meet all password requirements.");
    return;
  }

  if (password !== confirmPassword) {
    setError("Passwords do not match.");
    return;
  }

  setIsLoading(true);

  try {
    const supabase = createClient();

    // Verify the current authenticated user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setError(
        "Your session is invalid or expired. Please request a new reset link."
      );
      return;
    }

    // Update the actual password
    const { error } = await supabase.auth.updateUser({
      password: password,
    });

    if (error) {
      if (error.code === "same_password") {
        setError(
          "Your new password must be different from your previous password."
        );
      } else {
        setError(error.message);
      }

      return;
    }

    // Clear password fields
    setPassword("");
    setConfirmPassword("");

    // Display success screen
    setShowPreview(true);

    // Sign out after successful password reset
    try {
      const { error: signOutError } =
        await supabase.auth.signOut({
          scope: "local",
        });

      if (signOutError) {
        setLogoutWarning(true);
      }
    } catch {
      setLogoutWarning(true);
    }
  } catch {
    setError(
      "Unable to complete the password reset. Please try again."
    );
  } finally {
    setIsLoading(false);
  }
}

  return (
    <AuthLayout>
      <div className="w-full">
        {!showPreview ? (
          <>
            {/* Lock icon */}
            <div
              className="mx-auto mb-5 flex h-16 w-16
              items-center justify-center
              rounded-2xl border border-purple-400/20
              bg-purple-500/10
              shadow-lg shadow-purple-500/10"
            >
              <LockKeyhole
                size={30}
                className="text-purple-400"
              />
            </div>

            {/* Heading */}
            <div className="mb-6 text-center">
              <h1
                className="text-3xl font-bold
                tracking-tight text-white"
              >
                Set new password
              </h1>

              <p
                className="mt-3 text-sm
                leading-6 text-slate-400"
              >
                Create a new password for your
                MindVault account.
              </p>
            </div>

            {/* Error message */}
            {error && (
              <div
                role="alert"
                className="mb-5 flex items-center
                gap-3 rounded-xl
                border border-red-500/20
                bg-red-500/10 px-4 py-3
                text-sm text-red-300"
              >
                <CircleAlert size={18} />
                {error}
              </div>
            )}

            {/* Reset password form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* New password */}
              <div>
                <PasswordInput
                  id="newPassword"
                  label="New password"
                  placeholder="Enter your new password"
                  value={password}
                  autoComplete="new-password"
                  onChange={(value) => {
                    setPassword(value);
                    setError("");
                  }}
                />

                {/* Password strength */}
                {password.length > 0 && (
                  <div className="mt-3">
                    <div
                      className="mb-2 flex
                      items-center justify-between"
                    >
                      <span className="text-xs text-slate-400">
                        Password strength
                      </span>

                      <span
                        className="text-xs
                        font-medium text-slate-300"
                      >
                        {strengthLabel[strength]}
                      </span>
                    </div>

                    {/* Strength bars */}
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={`h-1 flex-1
                          rounded-full transition-all
                          duration-300
                          ${
                            level <= strength
                              ? strengthColor[strength]
                              : "bg-white/10"
                          }`}
                        />
                      ))}
                    </div>

                    {/* Requirements */}
                    <div
                      className="mt-3 grid
                      grid-cols-1 gap-2
                      sm:grid-cols-2"
                    >
                      {requirements.map((item) => (
                        <div
                          key={item.label}
                          className={`flex items-center
                          gap-1.5 text-xs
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
                  label="Confirm new password"
                  placeholder="Re-enter your new password"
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

             {/* Reset button */}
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
  enabled:hover:-translate-y-0.5
  enabled:hover:shadow-xl
  enabled:hover:shadow-purple-700/30
  enabled:hover:brightness-110
  disabled:cursor-not-allowed
  disabled:opacity-60"
>
  {isLoading ? (
    <>
      <span
        className="h-5 w-5 animate-spin
        rounded-full border-2
        border-white/30 border-t-white"
      />

      Updating password...
    </>
  ) : (
    <>
      Reset password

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

            {/* Back to login */}
            <div
              className="mt-6 border-t
              border-white/10 pt-5"
            >
              <Link
                href="/login"
                className="group flex items-center
                justify-center gap-2 text-sm
                font-medium text-slate-400
                transition-colors duration-300
                hover:text-purple-400"
              >
                <ArrowLeft
                  size={17}
                  className="transition-transform
                  group-hover:-translate-x-1"
                />

                Back to login
              </Link>
            </div>
          </>
        ) : (
          <>
            {/* Success screen preview */}
            <div className="text-center">
              <div
                className="mx-auto mb-6 flex h-20 w-20
                items-center justify-center
                rounded-full border
                border-emerald-400/20
                bg-emerald-500/10
                shadow-lg shadow-emerald-500/10"
              >
                <CircleCheck
                  size={40}
                  className="text-emerald-400"
                />
              </div>

              <h1
                className="text-3xl font-bold
                tracking-tight text-white"
              >
                Password reset
              </h1>

              <p
                className="mt-4 text-sm
                leading-6 text-slate-400"
              >
                Your new password meets all
                the requirements.
              </p>

              <div
  role="status"
  className="mt-5 rounded-xl
  border border-emerald-400/20
  bg-emerald-400/5 p-4
  text-sm text-emerald-300"
>
  Your password has been updated successfully.
  You can now log in with your new password.
</div>

{logoutWarning && (
  <p className="mt-3 text-sm text-amber-300">
    Your password was updated, but automatic logout
    failed. Please log out manually.
  </p>
)}

              <Link
                href="/login"
                className="mt-7 flex w-full
                items-center justify-center
                gap-2 rounded-xl
                bg-linear-to-r from-purple-500
                to-violet-700 py-3.5
                text-sm font-semibold text-white
                shadow-lg shadow-purple-900/25
                transition-all duration-300
                hover:-translate-y-0.5
                hover:brightness-110"
              >
                Continue to login
                <ArrowRight size={18} />
              </Link>
            </div>
          </>
        )}
      </div>
    </AuthLayout>
  );
}