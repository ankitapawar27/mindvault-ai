"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

import {
  ChevronDown,
  Menu,
  X,
  MessageSquare,
  Files,
  Network,
  Layers,
  GraduationCap,
  Briefcase,
  BookOpen,
  CircleHelp,
  Lightbulb,
  Library,
} from "lucide-react";

import Logo from "@/components/ui/Logo";

const navigation = [
  {
    title: "Product",
    items: [
      {
        name: "AI Document Chat",
        description: "Ask questions across your PDFs",
        href: "/chat",
        icon: MessageSquare,
      },
      {
        name: "Document Library",
        description: "Organize all your documents",
        href: "/documents",
        icon: Files,
      },
      {
        name: "Knowledge Graph",
        description: "Discover connected concepts",
        href: "/knowledge-graph",
        icon: Network,
      },
      {
        name: "AI Flashcards",
        description: "Turn knowledge into revision cards",
        href: "/flashcards",
        icon: Layers,
      },
    ],
  },
  {
    title: "Solutions",
    items: [
      {
        name: "For Students",
        description: "Study smarter with AI",
        href: "/solutions/students",
        icon: GraduationCap,
      },
      {
        name: "For Researchers",
        description: "Explore research documents",
        href: "/solutions/researchers",
        icon: BookOpen,
      },
      {
        name: "For Professionals",
        description: "Manage professional knowledge",
        href: "/solutions/professionals",
        icon: Briefcase,
      },
    ],
  },
  {
    title: "Resources",
    items: [
      {
        name: "How It Works",
        description: "Learn how MindVault AI works",
        href: "/how-it-works",
        icon: Lightbulb,
      },
      {
        name: "About Us",
        description: "Discover our mission",
        href: "/about",
        icon: Library,
      },
      {
        name: "Help Center",
        description: "Find answers to your questions",
        href: "/help",
        icon: CircleHelp,
      },
    ],
  },
];

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navbarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  return (
    <header
      ref={navbarRef}
      className={`fixed top-0 left-0 z-50 w-full
        transition-all duration-300
        ${
          scrolled || mobileOpen
            ? "border-b border-white/10 bg-[#070b1a]/90 backdrop-blur-xl"
            : "bg-transparent"
        }`}
    >
      <div
        className="mx-auto flex h-20 max-w-[1440px]
        items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        {/* Logo */}

        <Link
          href="/"
          onClick={closeMenus}
          className="flex items-center"
        >
          <div className="hidden sm:block">
            <Logo size={48} />
          </div>

          <div className="sm:hidden">
            <Logo size={38} />
          </div>
        </Link>

        {/* Desktop navigation */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {navigation.map((menu) => (
            <div key={menu.title} className="relative">
              <button
                type="button"
                aria-expanded={activeMenu === menu.title}
                onClick={() =>
                  setActiveMenu(
                    activeMenu === menu.title ? null : menu.title
                  )
                }
                className="flex cursor-pointer items-center gap-1.5
                text-[15px] font-medium text-slate-200
                transition-colors hover:text-purple-300"
              >
                {menu.title}

                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    activeMenu === menu.title ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {activeMenu === menu.title && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-12 left-1/2
                    w-[330px] -translate-x-1/2
                    rounded-2xl border border-white/10
                    bg-[#10162b]/95 p-2.5
                    shadow-2xl shadow-black/40
                    backdrop-blur-xl"
                  >
                    {menu.items.map((item) => {
                      const Icon = item.icon;

                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={closeMenus}
                          className="group flex items-center gap-3
                          rounded-xl p-3 transition-all
                          duration-200 hover:bg-purple-500/10"
                        >
                          <div
                            className="flex h-10 w-10 shrink-0
                            items-center justify-center
                            rounded-xl bg-purple-500/10
                            text-purple-400 transition-colors
                            group-hover:bg-purple-500/20"
                          >
                            <Icon size={20} />
                          </div>

                          <div>
                            <p
                              className="text-sm font-semibold
                              text-white group-hover:text-purple-300"
                            >
                              {item.name}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        {/* Login and signup buttons */}

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/login"
            onClick={closeMenus}
            className="rounded-xl border border-slate-400/60
            px-6 py-2.5 text-[15px] font-medium
            text-white transition-all duration-300
            hover:border-purple-400 hover:bg-purple-500/10"
          >
            Log in
          </Link>

          <Link
            href="/signup"
            onClick={closeMenus}
            className="rounded-xl border border-purple-400/40
            bg-gradient-to-r from-purple-600 to-violet-600
            px-6 py-2.5 text-[15px] font-semibold
            text-white transition-all duration-300
            hover:-translate-y-0.5 hover:shadow-lg
            hover:shadow-purple-500/30"
          >
            Get started
          </Link>
        </div>

        {/* Mobile menu button */}

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setActiveMenu(null);
          }}
          className="rounded-xl border border-white/10
          bg-white/5 p-2.5 text-white lg:hidden"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile navigation */}

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="max-h-[80vh] overflow-y-auto
            border-t border-white/10
            bg-[#0b1022] lg:hidden"
          >
            <div className="space-y-2 px-5 py-5">
              {navigation.map((menu) => (
                <div key={menu.title}>
                  <button
                    type="button"
                    aria-expanded={activeMenu === menu.title}
                    onClick={() =>
                      setActiveMenu(
                        activeMenu === menu.title ? null : menu.title
                      )
                    }
                    className="flex w-full items-center
                    justify-between rounded-xl px-4 py-3
                    font-medium text-white hover:bg-white/5"
                  >
                    {menu.title}

                    <ChevronDown
                      size={18}
                      className={`transition-transform ${
                        activeMenu === menu.title ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {activeMenu === menu.title && (
                    <div className="space-y-1 pl-3">
                      {menu.items.map((item) => {
                        const Icon = item.icon;

                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={closeMenus}
                            className="flex items-center gap-3
                            rounded-xl px-4 py-3 text-sm
                            text-slate-300 hover:bg-purple-500/10"
                          >
                            <Icon
                              size={18}
                              className="text-purple-400"
                            />

                            {item.name}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}

              <div className="flex gap-3 pt-4">
                <Link
                  href="/login"
                  onClick={closeMenus}
                  className="btn-secondary flex-1"
                >
                  Log in
                </Link>

                <Link
                  href="/signup"
                  onClick={closeMenus}
                  className="btn-primary flex-1"
                >
                  Get started
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}