import { createContext, useCallback, useContext, useEffect, useMemo, useState, type AnchorHTMLAttributes, type ReactNode } from "react";

/**
 * Tiny router.
 *  • "path" mode  → clean URLs (/faq) when the site is served from a domain root
 *  • "hash" mode  → #/faq when served from a sub-path / file (always works)
 */

export const ROUTE_PATHS = [
  "/",
  "/instagram-profile-picture-downloader",
  "/instagram-story-downloader",
  "/instagram-highlights-downloader",
  "/instagram-reels-downloader",
  "/instagram-video-downloader",
  "/how-to-use",
  "/faq",
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
  "/disclaimer",
  "/dmca",
];

const norm = (p: string) => {
  let x = p.split("?")[0].split("#")[0];
  if (!x.startsWith("/")) x = "/" + x;
  if (x.length > 1) x = x.replace(/\/+$/, "");
  return x || "/";
};

const MODE: "path" | "hash" = (() => {
  if (typeof window === "undefined") return "hash";
  if (!/^https?:$/.test(window.location.protocol)) return "hash";
  return ROUTE_PATHS.includes(norm(window.location.pathname)) ? "path" : "hash";
})();

const readPath = () => (MODE === "path" ? norm(window.location.pathname) : norm(window.location.hash.slice(1) || "/"));

interface Ctx {
  path: string;
  navigate: (to: string) => void;
}
const RouterContext = createContext<Ctx>({ path: "/", navigate: () => {} });

export function Router({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(readPath);

  useEffect(() => {
    const on = () => setPath(readPath());
    window.addEventListener("popstate", on);
    window.addEventListener("hashchange", on);
    return () => {
      window.removeEventListener("popstate", on);
      window.removeEventListener("hashchange", on);
    };
  }, []);

  const navigate = useCallback((to: string) => {
    const target = norm(to);
    if (MODE === "path") {
      window.history.pushState({}, "", target);
      setPath(target);
    } else {
      window.location.hash = target;
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const value = useMemo(() => ({ path, navigate }), [path, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export const useRouter = () => useContext(RouterContext);

export function Link({ to, onClick, children, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { navigate } = useRouter();
  const href = MODE === "path" ? to : `#${to}`;
  return (
    <a
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}
