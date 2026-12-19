"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  UploadCloud,
  BrainCircuit,
  MessageSquareText,
  FileText,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  Workflow,
  Database,
  Search,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Upload your documents",
    description:
      "Bring your PDFs, research papers and study materials into your personal knowledge workspace.",
    icon: UploadCloud,
    color: "#c084fc",
  },
  {
    number: "02",
    title: "Let AI understand",
    description:
      "Our RAG system processes your documents, creates embeddings and organizes information for intelligent retrieval.",
    icon: BrainCircuit,
    color: "#60a5fa",
  },
  {
    number: "03",
    title: "Discover answers",
    description:
      "Ask questions, explore connections and receive AI-generated answers with references to your original documents.",
    icon: MessageSquareText,
    color: "#22d3ee",
  },
];

const documents = [
  {
    name: "Machine Learning.pdf",
    size: "2.4 MB",
  },
  {
    name: "Neural Networks.pdf",
    size: "1.8 MB",
  },
  {
    name: "Research Notes.pdf",
    size: "3.2 MB",
  },
];

const processing = [
  {
    title: "Extracting document text",
    icon: FileText,
  },
  {
    title: "Generating embeddings",
    icon: BrainCircuit,
  },
  {
    title: "Building vector index",
    icon: Database,
  },
  {
    title: "Preparing semantic search",
    icon: Search,
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden
      px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Background glow */}

      <div
        className="pointer-events-none absolute
        top-1/2 right-0 h-[600px] w-[600px]
        -translate-y-1/2 rounded-full
        bg-purple-600/10 blur-[160px]"
      />

      <div className="relative mx-auto max-w-[1300px]">
        {/* Heading */}

        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 30 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <div
            className="mb-6 inline-flex items-center
            gap-2 rounded-full border border-purple-400/20
            bg-purple-500/10 px-5 py-2
            text-sm font-medium text-purple-300"
          >
            <Workflow size={17} />
            How It Works
          </div>

          <h2
            className="text-4xl leading-tight
            font-bold tracking-tight text-white
            sm:text-5xl lg:text-6xl"
          >
            From documents to
            <br />

            <span className="gradient-text">
              intelligent answers.
            </span>
          </h2>

          <p
            className="mx-auto mt-6 max-w-2xl
            text-lg leading-relaxed text-slate-400"
          >
            Three simple steps to transform your documents
            into a searchable knowledge workspace.
          </p>
        </motion.div>

        {/* Main layout */}

        <div
          className="grid items-center gap-14
          lg:grid-cols-2 lg:gap-20"
        >
          {/* Left side - Interactive steps */}

          <div className="relative space-y-5">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === index;

              return (
                <button
                  type="button"
                  key={step.number}
                  onClick={() => setActiveStep(index)}
                  aria-pressed={isActive}
                  className={`group relative flex w-full
                  cursor-pointer items-start gap-5
                  rounded-3xl border p-6 text-left
                  transition-all duration-300 sm:p-8
                  ${
                    isActive
                      ? "border-purple-500/40 bg-purple-500/10"
                      : "border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/5"
                  }`}
                >
                  {/* Active line */}

                  {isActive && (
                    <motion.div
                      layoutId="active-step"
                      className="absolute top-1/2 left-0
                      h-16 w-1 -translate-y-1/2
                      rounded-full bg-purple-400"
                    />
                  )}

                  {/* Icon */}

                  <div
                    className="flex h-14 w-14 shrink-0
                    items-center justify-center
                    rounded-2xl border"
                    style={{
                      color: step.color,
                      backgroundColor: `${step.color}15`,
                      borderColor: `${step.color}30`,
                    }}
                  >
                    <Icon size={26} />
                  </div>

                  {/* Text */}

                  <div>
                    <p
                      className="mb-2 text-xs
                      font-semibold tracking-[0.2em]"
                      style={{ color: step.color }}
                    >
                      STEP {step.number}
                    </p>

                    <h3
                      className="mb-3 text-xl
                      font-semibold text-white sm:text-2xl"
                    >
                      {step.title}
                    </h3>

                    <p
                      className="text-[15px]
                      leading-7 text-slate-400"
                    >
                      {step.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right side - Product preview */}

          <div className="relative">
            <div
              className="absolute inset-0 rounded-full
              bg-purple-600/15 blur-[100px]"
            />

            <div
              className="relative min-h-[480px]
              overflow-hidden rounded-3xl
              border border-purple-400/20
              bg-[#0d1326]/95
              shadow-2xl shadow-purple-950/30"
            >
              {/* Preview window header */}

              <div
                className="flex items-center
                justify-between border-b
                border-white/10 px-6 py-5"
              >
                <div className="flex gap-2">
                  <div
                    className="h-3 w-3 rounded-full
                    bg-red-400"
                  />

                  <div
                    className="h-3 w-3 rounded-full
                    bg-yellow-400"
                  />

                  <div
                    className="h-3 w-3 rounded-full
                    bg-emerald-400"
                  />
                </div>

                <span
                  className="text-sm font-medium
                  text-slate-400"
                >
                  MindVault AI
                </span>

                <Sparkles
                  size={18}
                  className="text-purple-400"
                />
              </div>

              {/* Animated previews */}

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="p-6 sm:p-8"
                >
                  {/* Step 1 - Upload preview */}

                  {activeStep === 0 && (
                    <div>
                      <div
                        className="mb-6 rounded-2xl
                        border-2 border-dashed
                        border-purple-400/40
                        bg-purple-500/5 p-8 text-center"
                      >
                        <UploadCloud
                          size={45}
                          className="mx-auto mb-4
                          text-purple-400"
                        />

                        <h3
                          className="mb-2 text-lg
                          font-semibold text-white"
                        >
                          Upload your documents
                        </h3>

                        <p className="text-sm text-slate-400">
                          Drag and drop your PDF files
                        </p>
                      </div>

                      <div className="space-y-3">
                        {documents.map((doc, index) => (
                          <motion.div
                            key={doc.name}
                            initial={
                              reduceMotion
                                ? false
                                : { opacity: 0, x: -15 }
                            }
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: index * 0.15,
                            }}
                            className="flex items-center
                            gap-3 rounded-xl border
                            border-white/10 bg-white/5 p-4"
                          >
                            <FileText
                              size={23}
                              className="shrink-0 text-red-400"
                            />

                            <div className="min-w-0 flex-1">
                              <p
                                className="truncate text-sm
                                font-medium text-white"
                              >
                                {doc.name}
                              </p>

                              <p className="text-xs text-slate-400">
                                {doc.size}
                              </p>
                            </div>

                            <CheckCircle2
                              size={20}
                              className="text-emerald-400"
                            />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 2 - Processing preview */}

                  {activeStep === 1 && (
                    <div>
                      <div className="mb-8 text-center">
                        <motion.div
                          animate={
                            reduceMotion
                              ? {}
                              : { scale: [1, 1.1, 1] }
                          }
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                          }}
                          className="mx-auto mb-5 flex
                          h-20 w-20 items-center
                          justify-center rounded-3xl
                          bg-purple-500/15"
                        >
                          <BrainCircuit
                            size={42}
                            className="text-purple-400"
                          />
                        </motion.div>

                        <h3
                          className="text-xl
                          font-semibold text-white"
                        >
                          Processing your knowledge
                        </h3>
                      </div>

                      <div className="space-y-6">
                        {processing.map((item, index) => {
                          const Icon = item.icon;

                          return (
                            <div key={item.title}>
                              <div
                                className="mb-3 flex
                                items-center gap-3"
                              >
                                <Icon
                                  size={18}
                                  className="text-purple-400"
                                />

                                <span
                                  className="text-sm
                                  text-slate-300"
                                >
                                  {item.title}
                                </span>
                              </div>

                              <div
                                className="h-2 overflow-hidden
                                rounded-full bg-white/10"
                              >
                                <motion.div
                                  initial={{
                                    width: reduceMotion
                                      ? "100%"
                                      : "0%",
                                  }}
                                  animate={{ width: "100%" }}
                                  transition={{
                                    duration: reduceMotion
                                      ? 0
                                      : 1.4,
                                    delay: index * 0.4,
                                  }}
                                  className="h-full rounded-full
                                  bg-gradient-to-r
                                  from-purple-500 to-cyan-400"
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Step 3 - Chat preview */}

                  {activeStep === 2 && (
                    <div className="space-y-6">
                      <div
                        className="flex items-center
                        gap-3 rounded-xl border
                        border-white/10 bg-white/5 p-4"
                      >
                        <FileText
                          size={25}
                          className="text-red-400"
                        />

                        <div>
                          <p
                            className="text-sm
                            font-semibold text-white"
                          >
                            Machine Learning.pdf
                          </p>

                          <p className="text-xs text-slate-400">
                            24 pages
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <div
                          className="rounded-2xl
                          rounded-br-sm bg-purple-600
                          px-5 py-4 text-sm text-white"
                        >
                          What is overfitting?
                        </div>
                      </div>

                      <motion.div
                        initial={
                          reduceMotion
                            ? false
                            : { opacity: 0, y: 10 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="rounded-2xl
                        rounded-bl-sm border
                        border-white/10 bg-white/5 p-5"
                      >
                        <div
                          className="mb-3 flex items-center
                          gap-2 text-purple-300"
                        >
                          <Sparkles size={18} />

                          <span className="text-sm font-semibold">
                            MindVault AI
                          </span>
                        </div>

                        <p
                          className="text-[15px]
                          leading-7 text-slate-300"
                        >
                          Overfitting occurs when a model
                          learns the training data too closely,
                          including noise, and performs poorly
                          on new data.
                        </p>

                        <div
                          className="mt-4 inline-flex
                          items-center gap-2 rounded-lg
                          border border-cyan-400/25
                          bg-cyan-400/10 px-3 py-2
                          text-xs text-cyan-300"
                        >
                          <FileText size={15} />

                          Page 12

                          <ArrowUpRight size={14} />
                        </div>
                      </motion.div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Preview indicator */}

            <p className="mt-5 text-center text-sm text-slate-500">
              Interactive product preview
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}