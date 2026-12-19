import { useId } from "react";

interface LogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
}

export default function Logo({
  size = 48,
  showText = true,
  className = "",
}: LogoProps) {
  const id = useId();

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size * 0.8}
        viewBox="0 0 100 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        role="img"
        aria-label={showText ? undefined : "MindVault AI"}
        aria-hidden={showText}
      >
        <defs>
          <linearGradient
            id={`${id}-top`}
            x1="10"
            y1="10"
            x2="90"
            y2="65"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#F0ABFC" />
            <stop offset="0.3" stopColor="#C084FC" />
            <stop offset="0.6" stopColor="#9333EA" />
            <stop offset="1" stopColor="#6D28D9" />
          </linearGradient>

          <linearGradient
            id={`${id}-bottom`}
            x1="12"
            y1="66"
            x2="88"
            y2="15"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#8B5CF6" />
            <stop offset="0.45" stopColor="#4C1D95" />
            <stop offset="0.75" stopColor="#7C3AED" />
            <stop offset="1" stopColor="#C084FC" />
          </linearGradient>

          <linearGradient
            id={`${id}-shine`}
            x1="20"
            y1="8"
            x2="78"
            y2="70"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="1" stopColor="#E9D5FF" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        {/* Rear folded ribbon */}
        <path
          d="
            M 7 51
            C 4 65, 13 72, 26 65
            L 68 39
            C 79 33, 86 34, 93 43
            L 96 30
            C 99 19, 91 14, 80 20
            L 35 46
            C 24 52, 15 51, 10 41
            Z
          "
          fill={`url(#${id}-bottom)`}
        />

        {/* Front flowing ribbon */}
        <path
          d="
            M 6 54
            L 14 22
            C 17 8, 28 4, 40 11
            C 55 20, 65 36, 80 41
            C 87 44, 93 40, 96 30
            L 88 61
            C 85 73, 76 76, 65 69
            C 49 59, 38 41, 24 37
            C 15 34, 9 43, 6 54
            Z
          "
          fill={`url(#${id}-top)`}
        />

        {/* Upper ribbon highlight */}
        <path
          d="
            M 7 50
            L 15 22
            C 18 10, 29 6, 40 12
            C 55 22, 66 37, 80 42
            C 87 45, 93 40, 95 33
          "
          stroke={`url(#${id}-shine)`}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      {showText && (
        <span
          className="whitespace-nowrap font-bold tracking-tight text-white"
          style={{ fontSize: size * 0.52 }}
        >
          MindVault AI
        </span>
      )}
    </div>
  );
}