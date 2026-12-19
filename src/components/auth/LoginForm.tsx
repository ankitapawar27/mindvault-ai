"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Mail,
  ArrowRight,
  LoaderCircle,
  CircleAlert,
  MailCheck,
} from "lucide-react";

import PasswordInput from "./PasswordInput";
import GoogleButton from "./GoogleButton";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [magicLink, setMagicLink] = useState(false);

  async function handleLogin(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!magicLink && !password) {
      setError("Please enter your password.");
      return;
    }

    setIsLoading(true);

    try {
      // Supabase integration will be added in Step 14.
      setError("Authentication setup is in progress.");
    } finally {
      setIsLoading(false);
    }
  }

  function toggleLoginMode() {
    setMagicLink(!magicLink);
    setError("");
    setPassword("");
  }

  return (
    <div className="w-full">
      {/* Heading */}
      <div className="mb-7 text-center">
        <h1
          className="text-3xl font-bold
          tracking-tight text-white"
        >
          {magicLink ? "Email login" : "Welcome back"}
        </h1>

        <p
          className="mt-2 text-sm
          leading-6 text-slate-400"
        >
          {magicLink
            ? "Receive a secure login link in your inbox"
            : "Log in to your MindVault workspace"}
        </p>
      </div>

      {/* Google login */}
      {!magicLink && (
        <>
          <GoogleButton />

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />

            <span
              className="text-xs font-medium
              tracking-wide text-slate-500"
            >
              OR CONTINUE WITH EMAIL
            </span>

            <div className="h-px flex-1 bg-white/10" />
          </div>
        </>
      )}

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="mb-5 flex items-center gap-3
          rounded-xl border border-red-500/20
          bg-red-500/10 px-4 py-3
          text-sm text-red-300"
        >
          <CircleAlert size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Login form */}
      <form
        onSubmit={handleLogin}
        className="space-y-5"
      >
        {/* Email field */}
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
              className="w-full rounded-xl
              border border-white/10
              bg-white/5 py-3.5 pl-11 pr-4
              text-sm text-white outline-none
              transition-all duration-300
              placeholder:text-slate-500
              focus:border-purple-500
              focus:ring-4
              focus:ring-purple-500/10"
            />
          </div>
        </div>

        {/* Password field */}
        {!magicLink && (
          <div>
            <PasswordInput
              value={password}
              onChange={(value) => {
                setPassword(value);
                setError("");
              }}
            />

            {/* Forgot password */}
            <div className="mt-3 flex justify-end">
              <Link
                href="/forgot-password"
                className="text-sm font-medium
                text-purple-400
                transition-colors duration-300
                hover:text-purple-300
                hover:underline"
              >
                Forgot password?
              </Link>
            </div>
          </div>
        )}

        {/* Login button */}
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

              {magicLink
                ? "Sending link..."
                : "Logging in..."}
            </>
          ) : (
            <>
              {magicLink
                ? "Send login link"
                : "Log in"}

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

      {/* Passwordless login */}
      <button
        type="button"
        onClick={toggleLoginMode}
        className="mt-4 flex w-full
        cursor-pointer items-center
        justify-center gap-2 rounded-xl
        border border-white/10
        py-3 text-sm font-medium
        text-slate-300
        transition-all duration-300
        hover:border-purple-400/30
        hover:bg-purple-500/5
        hover:text-purple-300"
      >
        <MailCheck size={17} />

        {magicLink
          ? "Log in with password"
          : "Email me a login link"}
      </button>

      {/* Bottom divider */}
      <div className="my-6 h-px bg-white/10" />

      {/* Create account */}
      <div className="space-y-3 text-center">
        <p className="text-sm text-slate-400">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold
            text-purple-400
            transition-colors duration-300
            hover:text-purple-300
            hover:underline"
          >
            Create account
          </Link>
        </p>

        {/* Email verification */}
        <p className="text-xs text-slate-500">
          Didn&apos;t receive a verification email?{" "}
          <Link
            href="/verify-email"
            className="font-medium text-purple-400
            transition-colors duration-300
            hover:text-purple-300
            hover:underline"
          >
            Resend email
          </Link>
        </p>
      </div>
    </div>
  );
}