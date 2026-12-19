"use client";

import { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  FileText,
  MessageSquareText,
  ScanSearch,
} from "lucide-react";

import AuthBackground from "./AuthBackground";

interface AuthLayoutProps {
  children: ReactNode;
}

const features = [
  {
    icon: FileText,
    title: "One connected workspace",
    description: "Organize your PDFs in one place.",
  },
  {
    icon: MessageSquareText,
    title: "Chat with your documents",
    description: "Ask questions across your files.",
  },
  {
    icon: ScanSearch,
    title: "Answers with sources",
    description: "Jump directly to the original content.",
  },
];

export default function AuthLayout({
  children,
}: AuthLayoutProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative min-h-dvh overflow-hidden">
      <AuthBackground />

      {/* Top navigation */}
      <header
        className="relative z-10 mx-auto flex
        w-full max-w-375 items-center
        justify-between px-5 py-6
        sm:px-10 lg:px-16 lg:py-5"
      >
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <Image
            src="/icon.svg"
            alt=""
            width={44}
            height={44}
            unoptimized
            className="h-9 w-9 object-contain
            sm:h-11 sm:w-11"
          />

          <span
            className="text-xl font-bold
            tracking-tight text-white sm:text-2xl"
          >
            MindVault AI
          </span>
        </Link>

        {/* Back to home */}
        <Link
          href="/"
          className="group flex items-center gap-2
          text-sm font-medium text-slate-400
          transition-colors duration-300
          hover:text-white"
        >
          <ArrowLeft
            size={18}
            className="transition-transform
            duration-300 group-hover:-translate-x-1"
          />

          <span className="hidden sm:inline">
            Back to home
          </span>

          <span className="sm:hidden">
            Home
          </span>
        </Link>
      </header>

      {/* Main layout */}
      <main
        className="relative z-10 mx-auto grid
        min-h-[calc(100dvh-84px)] w-full
        max-w-337.5 items-center
        gap-12 px-5 pb-8 pt-4
        sm:px-10 lg:grid-cols-2 lg:px-16
        lg:pb-8 lg:pt-2"
      >
        {/* Left branding section */}
        <motion.section
          initial={
            reduceMotion
              ? false
              : { opacity: 0, x: -35 }
          }
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="hidden lg:block"
        >
          <div className="max-w-140">
            {/* Heading */}
            <h2
              className="text-5xl font-bold
              leading-[1.12] tracking-tight
              text-white xl:text-6xl"
            >
              Your knowledge,
              <br />

              <span
                className="bg-linear-to-r
                from-fuchsia-400 via-purple-400
                to-violet-500 bg-clip-text
                text-transparent"
              >
                connected.
              </span>
            </h2>

            {/* Description */}
            <p
              className="mt-6 max-w-md
              text-lg leading-8 text-slate-400"
            >
              Turn your documents into an interactive
              knowledge base. Ask questions, discover
              insights and find the sources behind
              every answer.
            </p>

            {/* Features */}
            <div className="mt-10 space-y-7">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 15 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.2 + index * 0.12,
                    }}
                    className="flex items-center gap-4"
                  >
                    {/* Feature icon */}
                    <div
                      className="flex h-12 w-12
                      shrink-0 items-center
                      justify-center rounded-2xl
                      border border-purple-400/20
                      bg-purple-500/10
                      text-purple-400"
                    >
                      <Icon size={23} />
                    </div>

                    <div>
                      <h3
                        className="text-base
                        font-semibold text-white"
                      >
                        {feature.title}
                      </h3>

                      <p
                        className="mt-1 text-sm
                        text-slate-400"
                      >
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* Right authentication section */}
        <motion.section
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            ease: "easeOut",
          }}
          className="relative mx-auto w-full
          max-w-125"
        >
          {/* Glow behind card */}
          <div
            className="pointer-events-none
            absolute -inset-6 rounded-[40px]
            bg-purple-600/10 blur-3xl"
          />

          {/* Glass card */}
          <div
            className="relative rounded-[28px]
            border border-white/10
            bg-[#101325]/75 p-5
            shadow-[0_25px_80px_rgba(0,0,0,0.35)]
            backdrop-blur-2xl sm:p-7"
          >
            {children}
          </div>
        </motion.section>
      </main>
    </div>
  );
}