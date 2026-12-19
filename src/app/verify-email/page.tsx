"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  MailCheck,
  ArrowLeft,
  RefreshCw,
  Mail,
  Clock,
} from "lucide-react";

import AuthLayout from "@/components/auth/AuthLayout";

export default function VerifyEmailPage() {
  const [email, setEmail] = useState("");
  const [countdown, setCountdown] = useState(0);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => {
      setCountdown((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  function handleResend() {
    if (countdown > 0 || !email.trim()) return;

    // Supabase integration will be added in Step 14.
    setShowPreview(true);
    setCountdown(60);
  }

  return (
    <AuthLayout>
      <div className="w-full text-center">
        {/* Email icon */}
        <div
          className="mx-auto mb-6 flex h-20 w-20
          items-center justify-center rounded-3xl
          border border-purple-400/20
          bg-purple-500/10
          shadow-lg shadow-purple-500/10"
        >
          <MailCheck
            size={38}
            className="text-purple-400"
          />
        </div>

        {/* Heading */}
        <h1
          className="text-3xl font-bold
          tracking-tight text-white"
        >
          Verify your email
        </h1>

        <p
          className="mt-4 text-sm
          leading-6 text-slate-400"
        >
          Complete your registration by clicking
          the verification link in your inbox.
        </p>

        {/* Email address */}
        <div className="mt-6 text-left">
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
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setShowPreview(false);
              }}
              placeholder="Enter your registered email"
              autoComplete="email"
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

        {/* Verification preview */}
        {showPreview && (
          <div
            role="status"
            className="mt-5 rounded-xl
            border border-amber-400/20
            bg-amber-400/5 p-4"
          >
            <p className="text-sm text-amber-300">
              Preview mode — No verification email
              has been sent yet.
            </p>
          </div>
        )}

        {/* Resend button */}
        <button
          type="button"
          onClick={handleResend}
          disabled={countdown > 0 || !email.trim()}
          className="mt-6 flex w-full
          cursor-pointer items-center
          justify-center gap-2 rounded-xl
          bg-linear-to-r from-purple-500
          to-violet-700 py-3.5
          text-sm font-semibold text-white
          shadow-lg shadow-purple-900/25
          transition-all duration-300
          enabled:hover:-translate-y-0.5
          enabled:hover:brightness-110
          disabled:cursor-not-allowed
          disabled:opacity-60"
        >
          {countdown > 0 ? (
            <>
              <Clock size={18} />

              Resend in {countdown}s
            </>
          ) : (
            <>
              <RefreshCw size={18} />

              Resend verification email
            </>
          )}
        </button>

        {/* Email instructions */}
        <div
          className="mt-6 rounded-xl
          border border-white/5
          bg-white/5 p-4"
        >
          <p className="text-sm font-medium text-slate-200">
            Can't find the email?
          </p>

          <p
            className="mt-2 text-xs
            leading-5 text-slate-400"
          >
            Check your spam or junk folder and
            make sure your email address is correct.
          </p>
        </div>

        {/* Different email */}
        <Link
          href="/register"
          className="mt-5 inline-block text-sm
          font-medium text-purple-400
          transition-colors duration-300
          hover:text-purple-300
          hover:underline"
        >
          Use a different email
        </Link>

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
              duration-300
              group-hover:-translate-x-1"
            />

            Back to login
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}