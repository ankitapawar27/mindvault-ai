"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import KnowledgeGlobe from "./KnowledgeGlobe";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative flex min-h-[calc(100svh-80px)]
      items-center overflow-hidden"
    >
      {/* Background glow */}

      <div
        className="pointer-events-none absolute
        top-1/2 right-[10%] h-[500px] w-[500px]
        -translate-y-1/2 rounded-full
        bg-purple-600/10 blur-[150px]"
      />

      {/* Main content */}

      <div
        className="relative z-10 mx-auto grid
        w-full max-w-[1440px] grid-cols-1
        items-center gap-10 px-5 py-16
        sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-10"
      >
        {/* Left section */}

        <div className="text-center lg:text-left">
          {/* Main heading */}

          <motion.h1
            initial={
              reduceMotion ? false : { opacity: 0, y: 35 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="text-[clamp(2.6rem,5.2vw,5rem)]
            leading-[1.12] font-bold
            tracking-[-0.045em] text-white"
          >
            Your knowledge,
          </motion.h1>

          {/* Gradient heading */}

          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, y: 35 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: "easeOut",
            }}
          >
            <span
              className="inline-block bg-gradient-to-r
              from-[#e879f9] via-[#c084fc]
              to-[#8b5cf6] bg-clip-text
              pb-3 text-[clamp(3.2rem,6.5vw,6.5rem)]
              leading-[1.08] font-bold
              tracking-[-0.05em] text-transparent"
            >
              connected.
            </span>
          </motion.div>

          {/* Description */}

          <motion.p
            initial={
              reduceMotion ? false : { opacity: 0, y: 25 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: "easeOut",
            }}
            className="mx-auto mt-5 max-w-[520px]
            text-lg leading-relaxed font-normal
            text-slate-300 sm:text-xl
            lg:mx-0 xl:text-[25px]"
          >
            Ask questions across your PDFs and
            jump straight to the source.
          </motion.p>

          {/* Create workspace button */}

          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, y: 25 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.45,
              ease: "easeOut",
            }}
            className="mt-10 flex justify-center
            lg:justify-start"
          >
            <Link
              href="/signup"
              className="group relative inline-flex
              items-center justify-center gap-5
              overflow-hidden rounded-xl
              border border-purple-400/50
              bg-gradient-to-r from-[#a855f7]
              via-[#9333ea] to-[#6d28d9]
              px-8 py-4 text-lg font-semibold
              text-white shadow-lg shadow-purple-900/20
              transition-all duration-300
              hover:-translate-y-1
              hover:shadow-xl hover:shadow-purple-500/30
              sm:px-9 sm:py-5 sm:text-xl"
            >
              {/* Button shine effect */}

              <span
                className="absolute inset-0
                -translate-x-full bg-gradient-to-r
                from-transparent via-white/20
                to-transparent transition-transform
                duration-700 group-hover:translate-x-full"
              />

              <span className="relative">
                Create workspace
              </span>

              <ArrowRight
                size={25}
                className="relative transition-transform
                duration-300 group-hover:translate-x-2"
              />
            </Link>
          </motion.div>
        </div>

        {/* Right section - Animated Knowledge Globe */}

<motion.div
  initial={
    reduceMotion
      ? false
      : { opacity: 0, scale: 0.85 }
  }
  animate={{ opacity: 1, scale: 1 }}
  transition={{
    duration: 1.2,
    delay: 0.3,
    ease: "easeOut",
  }}
  className="relative flex w-full
  items-center justify-center"
>
  <KnowledgeGlobe />
</motion.div>
      </div>
    </section>
  );
}