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

import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import { LogOut, LayoutDashboard, Settings, UserRound } from "lucide-react";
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

// Update these paths as each page is built.
const dashboardPath: string | null = null;
const settingsPath: string | null = null;

function destination(
  label: string,
  path: string | null,
  icon: React.ReactNode,
  close: () => void,
) {
  const style = "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm";
  return path ? (
    <Link
      href={path}
      onClick={close}
      className={style + " text-white hover:bg-purple-500/10"}
    >
      {icon}
      {label}
    </Link>
  ) : (
    <button disabled type="button" className={style + " text-slate-400"}>
      {icon}
      {label}
      <span className="ml-auto text-xs">Coming soon</span>
    </button>
  );
}

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [profile, setProfile] = useState<{ id: string; name: string } | null>(
    null,
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const profileOpen = activeMenu === "account";
  const userId = user?.id;

  useEffect(() => {
    const supabase = createClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (event === "SIGNED_OUT") {
        setProfile(null);
        setActiveMenu(null);
        setMobileOpen(false);
        setError("");
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) return;
    let current = true;
    const supabase = createClient();
    void supabase
      .from("profiles")
      .select("full_name")
      .eq("id", userId)
      .maybeSingle()
      .then(({ data }) => {
        if (current && typeof data?.full_name === "string") {
          setProfile({ id: userId, name: data.full_name.trim() });
        }
      });
    return () => {
      current = false;
    };
  }, [userId]);

  const name =
    [
      profile && profile.id === userId ? profile.name : "",
      user?.user_metadata?.full_name,
      user?.user_metadata?.name,
      user?.email?.split("@")[0],
    ]
      .find(
        (value): value is string => typeof value === "string" && !!value.trim(),
      )
      ?.trim() || "User";
  const initial = Array.from(name)[0].toUpperCase();

  async function logout() {
    setBusy(true);
    setError("");
    try {
      const result = await createClient().auth.signOut({ scope: "local" });
      if (result.error) throw result.error;
      sessionStorage.removeItem("verificationEmail");
      window.location.replace("/");
    } catch {
      setError("Could not log out. Please try again.");
      setBusy(false);
    }
  }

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
        className="mx-auto flex h-20 max-w-360
        items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        {/* Logo */}

        <Link href="/" onClick={closeMenus} className="flex items-center">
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
                  setActiveMenu(activeMenu === menu.title ? null : menu.title)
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
                   w-82.5 -translate-x-1/2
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

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          {user === undefined ? (
            <div
              aria-label="Checking account"
              role="status"
              className="size-10 animate-pulse rounded-full bg-white/5"
            />
          ) : user ? (
            <>
              {dashboardPath && (
                <Link
                  href={dashboardPath}
                  onClick={closeMenus}
                  className="hidden rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-500 lg:block"
                >
                  Go to Dashboard
                </Link>
              )}
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={profileOpen}
                  aria-label={`Account for ${name}`}
                  onClick={() => {
                    setMobileOpen(false);
                    setActiveMenu(profileOpen ? null : "account");
                  }}
                  className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-purple-300/40 bg-linear-to-br from-fuchsia-500 via-purple-600 to-violet-800 text-lg font-bold text-white shadow-lg shadow-purple-600/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-purple-300 sm:size-11"
                >
                  {initial}
                </button>
                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      transition={{ duration: 0.16 }}
                      className="absolute -right-12 top-full mt-3 max-h-[75dvh] w-72 max-w-[calc(100vw-2.5rem)] overflow-y-auto rounded-2xl border border-white/10 bg-[#10162b] p-2.5 text-left shadow-2xl shadow-black/40 lg:right-0"
                    >
                      <div className="mb-2 border-b border-white/10 px-3 py-3">
                        <p className="mb-2 flex items-center gap-2 text-xs text-purple-300">
                          <UserRound size={15} /> My Profile
                        </p>
                        <p className="wrap-anywhere font-semibold text-white">
                          {name}
                        </p>
                        <p className="mt-1 wrap-anywhere text-sm text-slate-300">
                          {user.email}
                        </p>
                      </div>
                      {destination(
                        "My Dashboard",
                        dashboardPath,
                        <LayoutDashboard size={17} />,
                        closeMenus,
                      )}
                      {destination(
                        "Settings",
                        settingsPath,
                        <Settings size={17} />,
                        closeMenus,
                      )}
                      <div className="mt-2 border-t border-white/10 pt-2">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={logout}
                          className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-rose-300 hover:bg-rose-500/10 disabled:opacity-60"
                        >
                          <LogOut size={17} />
                          {busy ? "Logging out…" : "Log out"}
                        </button>
                        {error && (
                          <p
                            role="alert"
                            className="px-3 py-2 text-sm text-rose-300"
                          >
                            {error}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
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
                href="/register"
                onClick={closeMenus}
                className="rounded-xl border border-purple-400/40
            	bg-linear-to-r from-purple-600 to-violet-600
            px-6 py-2.5 text-[15px] font-semibold
            text-white transition-all duration-300
            hover:-translate-y-0.5 hover:shadow-lg
            hover:shadow-purple-500/30"
              >
                Get started
              </Link>
            </div>
          )}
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
                        activeMenu === menu.title ? null : menu.title,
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
                            <Icon size={18} className="text-purple-400" />

                            {item.name}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}

              {user === null && (
                <div className="flex gap-3 pt-4">
                  <Link
                    href="/login"
                    onClick={closeMenus}
                    className="btn-secondary flex-1"
                  >
                    Log in
                  </Link>

                  <Link
                    href="/register"
                    onClick={closeMenus}
                    className="btn-primary flex-1"
                  >
                    Get started
                  </Link>
                </div>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
