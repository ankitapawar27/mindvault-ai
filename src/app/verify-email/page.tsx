"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import Link from "next/link";

import {
  MailCheck,
  ArrowLeft,
  RefreshCw,
  Mail,
  Clock,
  CircleAlert,
  CircleCheck,
  LoaderCircle,
} from "lucide-react";

import AuthLayout from "@/components/auth/AuthLayout";
import { createClient } from "@/lib/supabase/client";

export default function VerifyEmailPage() {
  const emailRef = useRef<HTMLInputElement>(null);

  const [countdown, setCountdown] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Retrieve registered email
  useEffect(() => {
    const savedEmail =
      sessionStorage.getItem("verificationEmail");

    if (savedEmail && emailRef.current) {
      emailRef.current.value = savedEmail;
    }
  }, []);

  // Resend countdown
  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => {
      setCountdown((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  // Resend verification email
  async function handleResend(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (countdown > 0 || isLoading) return;

    const email = emailRef.current?.value
      .trim()
      .toLowerCase();

    setError("");
    setSuccess("");

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    setIsLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.resend({
        type: "signup",
        email: email,

        options: {
          emailRedirectTo:
            `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        if (error.status === 429) {
          setError(
            "Too many requests. Please wait before trying again."
          );

          setCountdown(60);
        } else {
          setError(error.message);
        }

        return;
      }

      setSuccess(
        "If your account needs verification, check your inbox for a new link."
      );

      setCountdown(60);
    } catch {
      setError(
        "Unable to send the email. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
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

        <form onSubmit={handleResend}>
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
                ref={emailRef}
                id="email"
                name="email"
                type="email"
                required
                onChange={() => {
                  setError("");
                  setSuccess("");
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

          {/* Error message */}
          {error && (
            <div
              role="alert"
              className="mt-5 flex items-center
              gap-3 rounded-xl
              border border-red-500/20
              bg-red-500/10 p-4
              text-left text-sm text-red-300"
            >
              <CircleAlert
                size={19}
                className="shrink-0"
              />

              <span>{error}</span>
            </div>
          )}

          {/* Success message */}
          {success && (
            <div
              role="status"
              className="mt-5 flex items-center
              gap-3 rounded-xl
              border border-emerald-500/20
              bg-emerald-500/10 p-4
              text-left text-sm text-emerald-300"
            >
              <CircleCheck
                size={19}
                className="shrink-0"
              />

              <span>{success}</span>
            </div>
          )}

          {/* Resend button */}
          <button
            type="submit"
            disabled={countdown > 0 || isLoading}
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
            {isLoading ? (
              <>
                <LoaderCircle
                  size={18}
                  className="animate-spin"
                />

                Sending email...
              </>
            ) : countdown > 0 ? (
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
        </form>

        {/* Instructions */}
        <div
          className="mt-6 rounded-xl
          border border-white/5
          bg-white/5 p-4"
        >
          <p
            className="text-sm font-medium
            text-slate-200"
          >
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
          onClick={() =>
            sessionStorage.removeItem("verificationEmail")
          }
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