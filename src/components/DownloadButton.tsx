import { useState, type ReactNode } from "react";
import { downloadFile } from "../lib/download";
import { CheckIcon, DownloadIcon } from "./Icons";

interface Props {
  url: string;
  filename: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "small";
  className?: string;
  stopPropagation?: boolean;
}

export default function DownloadButton({ url, filename, children, variant = "primary", className = "", stopPropagation }: Props) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "opened">("idle");

  const run = async (e: React.MouseEvent) => {
    if (stopPropagation) e.stopPropagation();
    if (state === "loading") return;
    setState("loading");
    const r = await downloadFile(url, filename);
    setState(r === "saved" ? "done" : "opened");
    setTimeout(() => setState("idle"), 3500);
  };

  const styles =
    variant === "primary"
      ? "ig-grad text-white shadow-lg shadow-fuchsia-500/20 hover:brightness-110 px-5 py-3 text-sm"
      : variant === "ghost"
      ? "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 px-4 py-2.5 text-sm"
      : "bg-white/95 text-slate-900 hover:bg-white px-3 py-1.5 text-xs shadow";

  return (
    <button
      type="button"
      onClick={run}
      disabled={state === "loading"}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition active:scale-[.98] disabled:opacity-70 ${styles} ${className}`}
    >
      {state === "loading" ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : state === "done" ? (
        <CheckIcon className="text-base" />
      ) : (
        <DownloadIcon className="text-base" />
      )}
      <span>
        {state === "loading" ? "Downloading…" : state === "done" ? "Saved!" : state === "opened" ? "Opened in new tab" : children}
      </span>
    </button>
  );
}
