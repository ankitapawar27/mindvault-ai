"use client";

import { motion, useReducedMotion } from "motion/react";

const documents = [
  {
    top: "14%",
    left: "18%",
    rotation: 10,
    delay: 0,
    duration: 4.5,
    width: "11%",
  },
  {
    top: "18%",
    left: "76%",
    rotation: -12,
    delay: 0.8,
    duration: 5.2,
    width: "10%",
  },
  {
    top: "48%",
    left: "7%",
    rotation: 12,
    delay: 1.3,
    duration: 4.8,
    width: "10%",
  },
  {
    top: "58%",
    left: "72%",
    rotation: 8,
    delay: 0.5,
    duration: 5.5,
    width: "12%",
  },
  {
    top: "76%",
    left: "36%",
    rotation: 10,
    delay: 1.7,
    duration: 4.3,
    width: "10%",
  },
];

export default function FloatingDocuments() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10"
    >
      {documents.map((doc, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            top: doc.top,
            left: doc.left,
            width: doc.width,
          }}
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  scale: 0.5,
                }
          }
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.8,
            delay: doc.delay * 0.4 + 0.5,
          }}
        >
          <motion.div
            animate={
              reduceMotion
                ? { rotate: doc.rotation }
                : {
                    y: [0, -12, 0],
                    rotate: [
                      doc.rotation,
                      doc.rotation + 5,
                      doc.rotation,
                    ],
                  }
            }
            transition={{
              duration: doc.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: doc.delay,
            }}
            className="relative"
          >
            {/* Purple glow behind document */}

            <div
              className="absolute inset-0 rounded-full
              bg-purple-500/40 blur-xl"
            />

            {/* Custom PDF document */}

            <svg
              viewBox="0 0 72 90"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="relative h-auto w-full
              drop-shadow-[0_0_12px_rgba(168,85,247,0.65)]"
            >
              <defs>
                <linearGradient
                  id={`paper-${index}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#FFFFFF" />

                  <stop offset="45%" stopColor="#EDE9FE" />

                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>

                <linearGradient
                  id={`fold-${index}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop stopColor="#F5F3FF" />

                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>

                <linearGradient
                  id={`label-${index}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop stopColor="#FB7185" />

                  <stop offset="100%" stopColor="#E11D48" />
                </linearGradient>
              </defs>

              {/* Document body */}

              <path
                d="M12 5
                   H46
                   L65 24
                   V77
                   Q65 85 57 85
                   H12
                   Q5 85 5 77
                   V13
                   Q5 5 12 5Z"
                fill={`url(#paper-${index})`}
                stroke="#E9D5FF"
                strokeWidth="1.5"
              />

              {/* Folded corner */}

              <path
                d="M46 5
                   V17
                   Q46 24 53 24
                   H65Z"
                fill={`url(#fold-${index})`}
              />

              {/* PDF label */}

              <rect
                x="1"
                y="26"
                width="44"
                height="23"
                rx="5"
                fill={`url(#label-${index})`}
              />

              <text
                x="23"
                y="42"
                textAnchor="middle"
                fontSize="15"
                fontWeight="800"
                fontFamily="Arial, sans-serif"
                fill="white"
              >
                PDF
              </text>

              {/* Document text lines */}

              <rect
                x="14"
                y="57"
                width="38"
                height="4"
                rx="2"
                fill="#8B5CF6"
                opacity="0.55"
              />

              <rect
                x="14"
                y="66"
                width="31"
                height="4"
                rx="2"
                fill="#8B5CF6"
                opacity="0.45"
              />

              <rect
                x="14"
                y="75"
                width="23"
                height="3"
                rx="1.5"
                fill="#8B5CF6"
                opacity="0.35"
              />
            </svg>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}