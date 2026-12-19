"use client";

import { motion, useReducedMotion } from "motion/react";

const particles = Array.from({ length: 55 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  size: (i % 3) + 1,
  duration: 4 + (i % 7),
  delay: (i % 8) * 0.5,
}));

export default function AuthBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0
      overflow-hidden bg-[#080B18]"
    >
      {/* Main purple glow */}
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                scale: [1, 1.15, 1],
                opacity: [0.5, 0.75, 0.5],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[-10%] top-[5%]
        h-162.5 w-162.5 rounded-full
        bg-purple-800/25 blur-[150px]"
      />

      {/* Secondary violet glow */}
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 35, 0],
                y: [0, -30, 0],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[-10%] bottom-[-15%]
        h-150 w-150 rounded-full
        bg-violet-700/15 blur-[140px]"
      />

      {/* Soft blue ambient light */}
      <div
        className="absolute bottom-[-20%] left-[10%]
        	h-125 w-125 rounded-full
        bg-blue-900/15 blur-[150px]"
      />

      {/* Floating cosmic particles */}
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-purple-200"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            opacity: 0.25,
            boxShadow: "0 0 8px rgba(192,132,252,0.6)",
          }}
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: [0.1, 0.65, 0.1],
                  y: [0, -15, 0],
                }
          }
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Subtle background overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(5,7,18,0.45) 100%)",
        }}
      />
    </div>
  );
}