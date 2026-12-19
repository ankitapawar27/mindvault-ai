"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Sparkles,
  Code2,
} from "lucide-react";

import Logo from "@/components/ui/Logo";

const footerLinks = [
  {
    title: "Product",
    links: [
      { name: "AI Document Chat", href: "/chat" },
      { name: "Semantic Search", href: "/search" },
      { name: "Knowledge Graph", href: "/knowledge-graph" },
      { name: "Smart Flashcards", href: "/flashcards" },
      { name: "AI Summaries", href: "/summaries" },
      { name: "Source Citations", href: "/citations" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { name: "For Students", href: "/solutions/students" },
      { name: "For Researchers", href: "/solutions/researchers" },
      {
        name: "For Professionals",
        href: "/solutions/professionals",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "How It Works", href: "/how-it-works" },
      { name: "About Us", href: "/about" },
      { name: "Help Center", href: "/help" },
    ],
  },
];

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <>
      {/* Call to action */}

      <section
        className="relative overflow-hidden
        px-5 pt-12 pb-28 sm:px-8 lg:px-12"
      >
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 40 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-[1300px]
          overflow-hidden rounded-[32px]
          border border-purple-400/25
          bg-[#0e1229] px-6 py-20 text-center
          sm:px-12 lg:py-24"
        >
          {/* Purple background glow */}

          <div
            className="pointer-events-none absolute
            -top-48 left-1/2 h-[500px] w-[700px]
            -translate-x-1/2 rounded-full
            bg-purple-600/25 blur-[120px]"
          />

          {/* Blue background glow */}

          <div
            className="pointer-events-none absolute
            -right-24 -bottom-40
            h-[400px] w-[400px]
            rounded-full bg-blue-600/15
            blur-[120px]"
          />

          {/* Decorative grid */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
            inset-0 opacity-[0.15]"
            style={{
              backgroundImage: `
                linear-gradient(
                  rgba(168,85,247,0.35) 1px,
                  transparent 1px
                ),
                linear-gradient(
                  90deg,
                  rgba(168,85,247,0.35) 1px,
                  transparent 1px
                )
              `,
              backgroundSize: "55px 55px",
              maskImage:
                "radial-gradient(ellipse at center, black, transparent 80%)",
            }}
          />

          {/* Decorative orbital circles */}

          <div
            className="pointer-events-none absolute
            top-1/2 left-1/2 h-[500px] w-[500px]
            -translate-x-1/2 -translate-y-1/2
            rounded-full border border-purple-400/10"
          />

          <div
            className="pointer-events-none absolute
            top-1/2 left-1/2 h-[700px] w-[700px]
            -translate-x-1/2 -translate-y-1/2
            rounded-full border border-purple-400/10"
          />

          {/* Main content */}

          <div className="relative z-10">
            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : { y: [0, -8, 0] }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="mx-auto mb-7 flex
              h-20 w-20 items-center
              justify-center rounded-3xl
              border border-purple-400/30
              bg-purple-500/15
              shadow-lg shadow-purple-500/20"
            >
              <Sparkles
                size={38}
                className="text-purple-300"
              />
            </motion.div>

            <h2
              className="text-4xl leading-tight
              font-bold tracking-tight text-white
              sm:text-5xl lg:text-6xl"
            >
              Ready to unlock
              <br />

              <span className="gradient-text">
                your knowledge?
              </span>
            </h2>

            <p
              className="mx-auto mt-6 max-w-2xl
              text-lg leading-relaxed text-slate-300"
            >
              Bring your documents together, discover
              connections and find answers with your own
              AI-powered workspace.
            </p>

            <div
              className="mt-10 flex flex-col
              items-center justify-center gap-5
              sm:flex-row"
            >
              <Link
                href="/signup"
                className="group btn-primary
                text-lg"
              >
                Get started for free

                <ArrowRight
                  size={22}
                  className="transition-transform
                  duration-300 group-hover:translate-x-2"
                />
              </Link>

              <Link
                href="/login"
                className="btn-secondary text-lg"
              >
                Log in
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}

      <footer
        className="relative overflow-hidden
        border-t border-white/10 bg-[#060916]"
      >
        <div
          className="mx-auto max-w-[1440px]
          px-5 pt-16 sm:px-8 lg:px-12 lg:pt-20"
        >
          <div
            className="grid grid-cols-2 gap-10
            pb-16 md:grid-cols-3 lg:grid-cols-5"
          >
            {/* Brand section */}

            <div
              className="col-span-2 md:col-span-3
              lg:col-span-2"
            >
              <Link href="/">
                <Logo size={46} />
              </Link>

              <p
                className="mt-6 max-w-sm
                text-[15px] leading-7 text-slate-400"
              >
                Your intelligent knowledge workspace.
                Organize documents, explore ideas and
                discover meaningful connections through
                the power of AI.
              </p>

              <a
                href="https://github.com/ankitapawar27/mindvault-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex
                items-center gap-2 rounded-xl
                border border-white/10 bg-white/5
                px-4 py-3 text-sm text-slate-300
                transition-all duration-300
                hover:border-purple-400/40
                hover:bg-purple-500/10
                hover:text-purple-300"
              >
                <Code2 size={19} />

                View on GitHub

                <ArrowUpRight size={15} />
              </a>
            </div>

            {/* Footer link columns */}

            {footerLinks.map((group) => (
              <div key={group.title}>
                <h3
                  className="mb-6 text-base
                  font-semibold text-white"
                >
                  {group.title}
                </h3>

                <ul className="space-y-4">
                  {group.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="inline-block text-sm
                        text-slate-400 transition-all
                        duration-300
                        hover:translate-x-1
                        hover:text-purple-300"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom section */}

          <div
            className="flex flex-col items-center
            justify-between gap-5 border-t
            border-white/10 py-7 md:flex-row"
          >
            <p
              className="text-center text-sm
              text-slate-400"
            >
              © {new Date().getFullYear()} MindVault AI.
              All rights reserved.
            </p>

            <p className="text-sm text-slate-400">
              Designed & Developed by{" "}
              <a
                href="https://github.com/ankitapawar27"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-purple-300
                transition-colors hover:text-purple-200"
              >
                Ankita Pawar
              </a>
            </p>

            {/* Back to top */}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group flex cursor-pointer
              items-center gap-2 rounded-xl
              border border-white/10
              bg-white/5 px-4 py-2.5 text-sm
              text-slate-300 transition-all
              duration-300 hover:border-purple-400/40
              hover:bg-purple-500/10
              hover:text-purple-300"
            >
              Back to top

              <ArrowUp
                size={17}
                className="transition-transform
                duration-300 group-hover:-translate-y-1"
              />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}