"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import {
  MessageSquareText,
  Search,
  Network,
  FileText,
  Layers,
  BookOpenCheck,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const features = [
  {
    title: "AI Document Chat",
    description:
      "Have intelligent conversations with your documents and get answers grounded in your uploaded content.",
    icon: MessageSquareText,
    href: "/chat",
    color: "#a855f7",
    background: "rgba(168,85,247,0.12)",
    border: "rgba(168,85,247,0.25)",
  },
  {
    title: "Semantic Search",
    description:
      "Discover relevant information across your documents, even when you don't remember the exact keywords.",
    icon: Search,
    href: "/search",
    color: "#60a5fa",
    background: "rgba(96,165,250,0.12)",
    border: "rgba(96,165,250,0.25)",
  },
  {
    title: "Knowledge Graph",
    description:
      "Explore relationships between concepts and visualize how your knowledge connects across documents.",
    icon: Network,
    href: "/knowledge-graph",
    color: "#22d3ee",
    background: "rgba(34,211,238,0.12)",
    border: "rgba(34,211,238,0.25)",
  },
  {
    title: "AI Summarization",
    description:
      "Transform lengthy documents into concise summaries, key insights and easy-to-understand takeaways.",
    icon: FileText,
    href: "/summaries",
    color: "#fb923c",
    background: "rgba(251,146,60,0.12)",
    border: "rgba(251,146,60,0.25)",
  },
  {
    title: "Smart Flashcards",
    description:
      "Generate personalized flashcards from your documents to improve retention and simplify revision.",
    icon: Layers,
    href: "/flashcards",
    color: "#f472b6",
    background: "rgba(244,114,182,0.12)",
    border: "rgba(244,114,182,0.25)",
  },
  {
    title: "Source Citations",
    description:
      "Verify AI-generated answers with references to original documents, relevant passages and page numbers.",
    icon: BookOpenCheck,
    href: "/citations",
    color: "#34d399",
    background: "rgba(52,211,153,0.12)",
    border: "rgba(52,211,153,0.25)",
  },
];

export default function Features() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="features"
      className="relative overflow-hidden px-5
      py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Background lighting */}

      <div
        className="pointer-events-none absolute
        top-0 left-[-150px] h-[500px] w-[500px]
        rounded-full bg-purple-600/10 blur-[160px]"
      />

      <div
        className="pointer-events-none absolute
        right-[-150px] bottom-0 h-[500px] w-[500px]
        rounded-full bg-blue-600/10 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-[1300px]">
        {/* Section heading */}

        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 30 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          {/* Feature badge */}

          <div
            className="mb-6 inline-flex items-center
            gap-2 rounded-full border border-purple-400/20
            bg-purple-500/10 px-5 py-2
            text-sm font-medium text-purple-300"
          >
            <Sparkles size={16} />
            Powerful Features
          </div>

          <h2
            className="text-4xl leading-tight
            font-bold tracking-tight text-white
            sm:text-5xl lg:text-6xl"
          >
            Everything your knowledge
            <br />

            <span className="gradient-text">
              needs to grow.
            </span>
          </h2>

          <p
            className="mx-auto mt-6 max-w-2xl
            text-base leading-relaxed text-slate-400
            sm:text-lg"
          >
            From intelligent conversations to visual
            connections, MindVault AI brings your documents
            together in one intelligent workspace.
          </p>
        </motion.div>

        {/* Feature cards */}

        <div
          className="grid grid-cols-1 gap-6
          md:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 40,
                      }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.6,
                  delay: (index % 3) * 0.12,
                }}
                className="h-full"
              >
                <Link
                  href={feature.href}
                  className="group block h-full rounded-3xl"
                >
                  <motion.div
                    whileHover={
                      reduceMotion
                        ? undefined
                        : {
                            y: -8,
                            borderColor: feature.color,
                            boxShadow: `0 12px 45px ${feature.background}`,
                          }
                    }
                    transition={{ duration: 0.3 }}
                    style={{
                      borderColor: feature.border,
                    }}
                    className="relative flex h-full
                    min-h-[290px] flex-col
                    overflow-hidden rounded-3xl
                    border bg-[#0d1326]/80
                    p-7 backdrop-blur-xl
                    sm:p-8"
                  >
                    {/* Hover glow */}

                    <div
                      className="pointer-events-none absolute
                      -top-20 -right-20 h-52 w-52
                      rounded-full opacity-[0.08] blur-3xl
                      transition-opacity duration-500
                      group-hover:opacity-20"
                      style={{
                        backgroundColor: feature.color,
                      }}
                    />

                    {/* Icon and arrow */}

                    <div
                      className="relative mb-7 flex
                      items-start justify-between"
                    >
                      <div
                        className="flex h-16 w-16
                        items-center justify-center
                        rounded-2xl border
                        transition-transform duration-300
                        group-hover:scale-110
                        group-hover:rotate-6"
                        style={{
                          backgroundColor: feature.background,
                          borderColor: feature.border,
                          color: feature.color,
                        }}
                      >
                        <Icon
                          size={30}
                          strokeWidth={1.8}
                        />
                      </div>

                      <div
                        className="flex h-10 w-10
                        items-center justify-center
                        rounded-full border border-white/10
                        bg-white/5 text-slate-400
                        transition-all duration-300
                        group-hover:-translate-y-1
                        group-hover:translate-x-1
                        group-hover:text-white"
                      >
                        <ArrowUpRight size={20} />
                      </div>
                    </div>

                    {/* Feature title */}

                    <h3
                      className="relative mb-3
                      text-2xl font-semibold
                      tracking-tight text-white"
                    >
                      {feature.title}
                    </h3>

                    {/* Feature description */}

                    <p
                      className="relative mb-7
                      flex-1 text-[15px]
                      leading-7 text-slate-400"
                    >
                      {feature.description}
                    </p>

                    {/* Explore feature */}

                    <div
                      className="relative inline-flex
                      items-center gap-2 text-sm
                      font-medium"
                      style={{
                        color: feature.color,
                      }}
                    >
                      Explore feature

                      <ArrowUpRight
                        size={16}
                        className="transition-transform
                        duration-300
                        group-hover:translate-x-1
                        group-hover:-translate-y-1"
                      />
                    </div>

                    {/* Bottom accent line */}

                    <div
                      className="absolute bottom-0
                      left-0 h-[2px] w-full
                      origin-left scale-x-0
                      transition-transform duration-500
                      group-hover:scale-x-100"
                      style={{
                        background: `linear-gradient(
                          90deg,
                          transparent,
                          ${feature.color},
                          transparent
                        )`,
                      }}
                    />
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}