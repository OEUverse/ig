import { useEffect, useState } from "react";
import { Link, useRouter } from "../lib/router";
import { TOOLS } from "../data/content";
import { Logo } from "./Icons";

const EXTRA = [
  { to: "/how-to-use", label: "How to Use" },
  { to: "/faq", label: "FAQ" },
];

function getInitialDark() {
  if (typeof window === "undefined") return false;
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") return saved === "dark";
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(getInitialDark);
  const { path } = useRouter();

  const links = [...TOOLS.map((t) => ({ to: t.path, label: t.short })), ...EXTRA];

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onResize = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);

  const bar =
    "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 motion-reduce:transition-none";

  return (
    <>
      {/* Header ke bahar hai, warna backdrop-filter ki wajah se full screen blur nahi hota */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-md transition-all duration-300 lg:hidden dark:bg-black/50 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      <header className="sticky top-0 z-40 px-3 pt-3">
        <div className="relative mx-auto max-w-6xl">
          <div
            className={`flex items-center justify-between gap-2 rounded-2xl border px-3 backdrop-blur-xl transition-all duration-500 sm:px-4 ${
              scrolled
                ? "h-14 border-fuchsia-200/80 bg-white/80 shadow-lg shadow-fuchsia-500/10 dark:border-fuchsia-500/25 dark:bg-slate-950/80"
                : "h-16 border-slate-200/80 bg-white/90 shadow-sm dark:border-slate-700/70 dark:bg-slate-900/90"
            }`}
          >
            <Link to="/" className="group flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
              <span className="transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                <Logo />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                IG
                <span className="bg-gradient-to-r from-fuchsia-600 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                  zip
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`whitespace-nowrap rounded-xl px-2.5 py-2 text-sm font-medium transition-all duration-300 xl:px-3 ${
                    path === l.to
                      ? "bg-gradient-to-r from-fuchsia-600 to-pink-500 text-white shadow-md shadow-fuchsia-500/25"
                      : "text-slate-600 hover:-translate-y-0.5 hover:bg-fuchsia-50 hover:text-fuchsia-700 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setDark((v) => !v)}
                aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
                className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-700 transition-all duration-300 hover:border-fuchsia-300 active:scale-90 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  className={`absolute h-5 w-5 transition-all duration-500 ${dark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`}>
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                  className={`absolute h-5 w-5 transition-all duration-500 ${dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`}>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5" />
                </svg>
              </button>

              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-600 to-pink-500 text-white shadow-md shadow-fuchsia-500/30 transition active:scale-90 lg:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((v) => !v)}
              >
                <span className="relative block h-4 w-5">
                  <span className={`${bar} ${open ? "top-[7px] rotate-45" : "top-0"}`} />
                  <span className={`${bar} top-[7px] ${open ? "scale-x-0 opacity-0" : ""}`} />
                  <span className={`${bar} ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
                </span>
              </button>
            </div>
          </div>

          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className={`absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem)] origin-top overflow-y-auto rounded-3xl border-2 border-fuchsia-200/80 bg-white/95 p-3 shadow-2xl shadow-fuchsia-500/15 backdrop-blur-xl transition-all duration-300 ease-out motion-reduce:transition-none lg:hidden dark:border-fuchsia-500/25 dark:bg-slate-900/95 ${
              open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-3 scale-95 opacity-0"
            }`}
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {links.map((l, i) => (
                <div
                  key={l.to}
                  style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }}
                  className={`grid transition-all duration-300 motion-reduce:transition-none ${
                    open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                  }`}
                >
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-center rounded-2xl border px-3 py-3 text-center text-sm font-semibold transition active:scale-95 ${
                      path === l.to
                        ? "border-transparent bg-gradient-to-r from-fuchsia-600 to-pink-500 text-white shadow-md"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-fuchsia-300 hover:bg-fuchsia-50 hover:text-fuchsia-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-fuchsia-500/50 dark:hover:bg-slate-700"
                    }`}
                  >
                    {l.label}
                  </Link>
                </div>
              ))}
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
