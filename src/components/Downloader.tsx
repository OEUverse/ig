import { useEffect, useRef, useState } from "react";
import { ApiError, fetchHighlightStories, fetchMedia, fetchProfile, parseInput, type MediaItem, type Profile, type Target } from "../lib/api";
import type { TabKey } from "../data/content";
import ProfileView from "./ProfileView";
import MediaModal from "./MediaModal";
import MediaCard from "./MediaCard";
import { PasteIcon, SearchIcon, CloseIcon } from "./Icons";

type Result =
  | { kind: "profile"; profile: Profile; tab: TabKey | null; key: string }
  | { kind: "media"; item: MediaItem; owner: string };

interface Props {
  placeholder: string;
  button: string;
  initialTab: TabKey | null;
}

const EXAMPLES = ["instagram", "cristiano", "natgeo"];

export default function Downloader({ placeholder, button, initialTab }: Props) {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [modal, setModal] = useState<MediaItem | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (result) resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [result]);

  const run = async (raw: string) => {
    const t: Target | null = parseInput(raw);
    if (!t) {
      setError("Please enter a valid Instagram username or a link to a post, reel, story or highlight.");
      setResult(null);
      return;
    }
    setError(null);
    setLoading(true);
    setResult(null);
    try {
      if (t.kind === "profile") {
        const profile = await fetchProfile(t.username);
        setResult({ kind: "profile", profile, tab: t.storyId ? "stories" : initialTab, key: `${profile.username}-${Date.now()}` });
      } else if (t.kind === "media") {
        const item = await fetchMedia(t.code, t.mediaType);
        const owner = item.owner || "instagram";
        setResult({ kind: "media", item, owner });
        setModal(item);
      } else {
        // Highlight link → show stories of that highlight
        const items = await fetchHighlightStories(t.id);
        if (!items.length) throw new ApiError("No stories found in this highlight. It may be private or removed.", 404);
        setResult({ kind: "media", item: { id: t.id, caption: "", isVideo: false, children: items }, owner: "highlight" });
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loading) void run(value);
  };

  const paste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setValue(text.trim());
        void run(text);
      }
    } catch {
      setError("Clipboard access was blocked by your browser. Please paste manually (long-press → Paste).");
    }
  };

  return (
    <div>
      <form onSubmit={submit} className="mx-auto max-w-3xl" role="search">
        <label htmlFor="ig-input" className="sr-only">
          Instagram link or username
        </label>
        <div className="flex flex-col gap-3 rounded-3xl bg-white p-2.5 shadow-2xl shadow-fuchsia-500/10 ring-1 ring-slate-200 sm:flex-row sm:items-center sm:rounded-full sm:p-2">
          <div className="relative flex flex-1 items-center">
            <SearchIcon className="pointer-events-none absolute left-4 text-xl text-slate-400" />
            <input
              id="ig-input"
              type="text"
              inputMode="url"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={placeholder}
              className="w-full rounded-full bg-transparent py-3.5 pl-12 pr-24 text-base text-slate-900 outline-none placeholder:text-slate-400"
            />
            <div className="absolute right-2 flex items-center gap-1">
              {value && (
                <button type="button" onClick={() => setValue("")} className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="Clear">
                  <CloseIcon />
                </button>
              )}
              <button
                type="button"
                onClick={paste}
                className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
              >
                <PasteIcon /> Paste
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="ig-grad inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-bold text-white shadow-lg transition hover:brightness-110 active:scale-[.98] disabled:opacity-70"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> Fetching…
              </>
            ) : (
              button
            )}
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
          <span>Try:</span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => {
                setValue(`@${ex}`);
                void run(ex);
              }}
              className="rounded-full bg-white px-3 py-1 font-medium text-slate-700 ring-1 ring-slate-200 hover:bg-fuchsia-50 hover:text-fuchsia-700"
            >
              @{ex}
            </button>
          ))}
        </div>
      </form>

      <div ref={resultRef} className="mx-auto mt-8 max-w-5xl scroll-mt-24 px-0">
        {error && (
          <div role="alert" className="mx-auto max-w-3xl rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {loading && (
          <div className="mx-auto max-w-3xl space-y-4">
            <div className="shimmer h-44 rounded-3xl" />
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="shimmer aspect-[4/5] rounded-xl" />
              ))}
            </div>
          </div>
        )}

        {result?.kind === "profile" && <ProfileView key={result.key} profile={result.profile} initialTab={result.tab} />}

        {result?.kind === "media" && (
          <div className="mx-auto max-w-3xl">
            {result.item.children.length > 0 && result.owner === "highlight" ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {result.item.children.map((m) => (
                  <MediaCard key={m.id} item={m} owner="highlight" onOpen={setModal} />
                ))}
              </div>
            ) : (
              <div className="mx-auto w-48">
                <MediaCard item={result.item} owner={result.owner} onOpen={setModal} />
              </div>
            )}
            <p className="mt-4 text-center text-sm text-slate-500">Tap the preview to play it or download in HD.</p>
          </div>
        )}
      </div>

      {modal && result?.kind === "media" && <MediaModal item={modal} owner={result.owner} onClose={() => setModal(null)} />}
    </div>
  );
}
