"use client";

import { LoaderCircle } from "lucide-react";

interface GoogleButtonProps {
  onClick?: () => void;
  isLoading?: boolean;
  disabled?: boolean;
}

export default function GoogleButton({
  onClick,
  isLoading = false,
  disabled = false,
}: GoogleButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isLoading || disabled || !onClick}
      className="group flex w-full items-center
      justify-center gap-3 rounded-xl
      border border-white/15
      bg-white/5 px-4 py-3.5
      text-sm font-medium text-white
      transition-all duration-300
      hover:border-purple-400/40
      hover:bg-white/10
      hover:shadow-lg
      hover:shadow-purple-500/10
      focus-visible:outline-2
      focus-visible:outline-purple-400
      enabled:cursor-pointer
      disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <LoaderCircle
          size={20}
          className="animate-spin text-purple-400"
        />
      ) : (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.09-1.93 3.27-4.77 3.27-8.09z"
          />

          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.98.66-2.23 1.05-3.71 1.05-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23z"
          />

          <path
            fill="#FBBC05"
            d="M5.84 14.09A6.61 6.61 0 0 1 5.5 12c0-.73.13-1.43.34-2.09V7.07H2.15A11 11 0 0 0 1 12c0 1.77.42 3.44 1.15 4.93l3.69-2.84z"
          />

          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.2 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.15 7.07l3.69 2.84C6.71 7.31 9.14 5.38 12 5.38z"
          />
        </svg>
      )}

      <span>
        {isLoading
          ? "Connecting to Google..."
          : "Continue with Google"}
      </span>
    </button>
  );
}