import { useCallback, useEffect, useRef, useState } from "react";
import {
  fetchFeed,
  fetchHighlights,
  fetchHighlightStories,
  fetchStories,
  fmt,
  type Highlight,
  type MediaItem,
  type Profile,
} from "../lib/api";
import type { TabKey } from "../data/content";
import { buildFilename } from "../lib/download";
import DownloadButton from "./DownloadButton";
import MediaCard from "./MediaCard";
import MediaModal from "./MediaModal";
import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  ExpandIcon,
  ExternalIcon,
  FilmIcon,
  GridIcon,
  LockIcon,
  StarIcon,
  VerifiedIcon,
  ClockIcon,
} from "./Icons";

interface FeedState {
  items: MediaItem[];
  next?: string;
  loading: boolean;
  error?: string;
  loaded: boolean;
}
const emptyFeed: FeedState = { items: [], loading: false, loaded: false };

const TABS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: "posts", label: "Posts", icon: <GridIcon /> },
  { key: "reels", label: "Reels", icon: <FilmIcon /> },
  { key: "stories", label: "Stories", icon: <ClockIcon /> },
  { key: "highlights", label: "Highlights", icon: <StarIcon /> },
];

const errMsg = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong. Please try again.");

function Skeleton({ n = 8 }: { n?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className="shimmer aspect-[4/5] rounded-xl" />
      ))}
    </div>
  );
}

function Empty({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div className="mb-3 text-4xl text-slate-300">{icon}</div>
      <p className="font-semibold text-slate-800">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-slate-500">{text}</p>
    </div>
  );
}

interface Props {
  profile: Profile;
  initialTab: TabKey | null;
}

export default function ProfileView({ profile, initialTab }: Props) {
  const u = profile.username;
  const [tab, setTab] = useState<TabKey | null>(profile.isPrivate ? null : initialTab);
  const [feeds, setFeeds] = useState<Record<"posts" | "reels" | "stories", FeedState>>({
    posts: emptyFeed,
    reels: emptyFeed,
    stories: emptyFeed,
  });
  const [hl, setHl] = useState<{ list: Highlight[]; loading: boolean; error?: string; loaded: boolean }>({ list: [], loading: false, loaded: false });
  const [selHl, setSelHl] = useState<Highlight | null>(null);
  const [hlStories, setHlStories] = useState<{ items: MediaItem[]; loading: boolean; error?: string }>({ items: [], loading: false });
  const [modal, setModal] = useState<MediaItem | null>(null);
  const [dpOpen, setDpOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const started = useRef<Record<string, boolean>>({});

  const patch = (k: "posts" | "reels" | "stories", p: Partial<FeedState>) =>
    setFeeds((f) => ({ ...f, [k]: { ...f[k], ...p } }));

  const loadFeed = useCallback(
    async (k: "posts" | "reels", more = false) => {
      const cur = feeds[k];
      patch(k, { loading: true, error: undefined });
      try {
        const r = await fetchFeed(k, u, more ? cur.next : undefined);
        const known = new Set(more ? cur.items.map((i) => i.id) : []);
        const fresh = r.items.filter((i) => !known.has(i.id));
        setFeeds((f) => ({
          ...f,
          [k]: { items: more ? [...f[k].items, ...fresh] : fresh, next: fresh.length ? r.next : undefined, loading: false, loaded: true },
        }));
      } catch (e) {
        patch(k, { loading: false, loaded: true, error: errMsg(e) });
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [u, feeds.posts.next, feeds.reels.next, feeds.posts.items, feeds.reels.items]
  );

  const loadStories = useCallback(async () => {
    patch("stories", { loading: true, error: undefined });
    try {
      const items = await fetchStories(u);
      patch("stories", { items, loading: false, loaded: true });
    } catch (e) {
      patch("stories", { loading: false, loaded: true, error: errMsg(e) });
    }
  }, [u]);

  const loadHighlights = useCallback(async () => {
    setHl((h) => ({ ...h, loading: true, error: undefined }));
    try {
      const list = await fetchHighlights(u);
      setHl({ list, loading: false, loaded: true });
    } catch (e) {
      setHl({ list: [], loading: false, loaded: true, error: errMsg(e) });
    }
  }, [u]);

  // Lazy-load tab data once
  useEffect(() => {
    if (!tab || started.current[tab]) return;
    started.current[tab] = true;
    if (tab === "posts" || tab === "reels") void loadFeed(tab);
    if (tab === "stories") void loadStories();
    if (tab === "highlights") void loadHighlights();
  }, [tab, loadFeed, loadStories, loadHighlights]);

  const openHighlight = async (h: Highlight) => {
    setSelHl(h);
    setHlStories({ items: [], loading: true });
    try {
      const items = await fetchHighlightStories(h.id);
      setHlStories({ items, loading: false });
    } catch (e) {
      setHlStories({ items: [], loading: false, error: errMsg(e) });
    }
  };

  const copyBio = async () => {
    try {
      await navigator.clipboard.writeText(profile.bio);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const retry = (k: TabKey) => {
    if (k === "posts" || k === "reels") void loadFeed(k);
    if (k === "stories") void loadStories();
    if (k === "highlights") void loadHighlights();
  };

  const renderGrid = (k: "posts" | "reels" | "stories") => {
    const f = feeds[k];
    if (f.loading && !f.items.length) return <Skeleton />;
    if (f.error && !f.items.length)
      return (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-sm font-medium text-red-700">{f.error}</p>
          <button type="button" onClick={() => retry(k)} className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">
            Try again
          </button>
        </div>
      );
    if (f.loaded && !f.items.length)
      return (
        <Empty
          icon={k === "stories" ? <ClockIcon /> : k === "reels" ? <FilmIcon /> : <GridIcon />}
          title={k === "stories" ? "No active stories" : `No ${k} found`}
          text={k === "stories" ? "This account has no story published in the last 24 hours." : `We couldn't find any public ${k} for @${u}.`}
        />
      );
    return (
      <>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {f.items.map((m) => (
            <MediaCard key={m.id} item={m} owner={u} onOpen={setModal} />
          ))}
        </div>
        {(k === "posts" || k === "reels") && f.next && (
          <div className="mt-6 text-center">
            <button
              type="button"
              disabled={f.loading}
              onClick={() => loadFeed(k, true)}
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50 disabled:opacity-60"
            >
              {f.loading ? "Loading…" : "Load more"}
            </button>
          </div>
        )}
        {f.error && f.items.length > 0 && <p className="mt-4 text-center text-sm text-red-600">{f.error}</p>}
      </>
    );
  };

  return (
    <section className="space-y-6" aria-label={`Instagram profile @${u}`}>
      {/* Profile card */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
        <div className="ig-grad h-20 sm:h-24" />
        <div className="px-5 pb-6 sm:px-8">
          <div className="-mt-12 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end">
            <button
              type="button"
              onClick={() => setDpOpen(true)}
              className="group relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-white bg-slate-200 shadow-lg sm:h-32 sm:w-32"
              aria-label="View profile picture full size"
            >
              {profile.avatar && (
                <img src={profile.avatar} alt={`${u} profile picture`} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              )}
              <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-xl text-white opacity-0 transition group-hover:opacity-100">
                <ExpandIcon />
              </span>
            </button>

            <div className="min-w-0 flex-1 sm:pb-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-xl font-extrabold text-slate-900 sm:text-2xl">{u}</h2>
                {profile.isVerified && <VerifiedIcon className="text-xl text-sky-500" aria-label="Verified" />}
                {profile.isPrivate && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                    <LockIcon /> Private
                  </span>
                )}
                {profile.isBusiness && <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-sky-800">Business</span>}
              </div>
              {profile.fullName && <p className="text-slate-600">{profile.fullName}{profile.pronouns ? ` · ${profile.pronouns}` : ""}</p>}
            </div>

            <div className="flex flex-wrap gap-2 sm:pb-1">
              {profile.avatar && (
                <DownloadButton url={profile.avatar} filename={buildFilename(`${u}_profile_picture_hd`, profile.avatar, false)}>
                  Download HD Profile Photo
                </DownloadButton>
              )}
              <a
                href={`https://www.instagram.com/${u}/`}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Instagram <ExternalIcon />
              </a>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-3 divide-x divide-slate-200 rounded-2xl bg-slate-50 py-3 text-center">
            {[
              ["Posts", profile.posts],
              ["Followers", profile.followers],
              ["Following", profile.following],
            ].map(([label, v]) => (
              <div key={label as string}>
                <dd className="text-lg font-extrabold text-slate-900 sm:text-xl">{fmt(v as number | undefined)}</dd>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label as string}</dt>
              </div>
            ))}
          </dl>

          {(profile.bio || profile.category || profile.externalUrl) && (
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Bio</h3>
                {profile.bio && (
                  <button type="button" onClick={copyBio} className="flex items-center gap-1 text-xs font-semibold text-fuchsia-700 hover:underline">
                    {copied ? <CheckIcon /> : <CopyIcon />} {copied ? "Copied" : "Copy bio"}
                  </button>
                )}
              </div>
              {profile.category && <p className="text-sm font-medium text-slate-500">{profile.category}</p>}
              {profile.bio && <p className="whitespace-pre-line break-words text-[15px] leading-relaxed text-slate-800">{profile.bio}</p>}
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {(profile.bioLinks.length ? profile.bioLinks : profile.externalUrl ? [{ url: profile.externalUrl, title: undefined }] : []).slice(0, 4).map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer nofollow ugc"
                    className="inline-flex max-w-full items-center gap-1 truncate text-sm font-semibold text-sky-700 hover:underline"
                  >
                    <ExternalIcon className="shrink-0" /> <span className="truncate">{l.title || l.url.replace(/^https?:\/\//, "")}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      {profile.isPrivate ? (
        <Empty
          icon={<LockIcon />}
          title="This account is private"
          text="Only the profile picture and public info are available. Posts, reels, stories and highlights of private accounts can't be downloaded."
        />
      ) : (
        <div>
          <div className="mb-4 flex gap-1 overflow-x-auto rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-slate-200" role="tablist">
            {TABS.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={tab === t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  tab === t.key ? "ig-grad text-white shadow" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          {!tab && <Empty icon={<GridIcon />} title="Choose what to download" text="Select Posts, Reels, Stories or Highlights above to load them." />}
          {(tab === "posts" || tab === "reels" || tab === "stories") && renderGrid(tab)}

          {tab === "highlights" && (
            <div className="space-y-6">
              {hl.loading && (
                <div className="flex gap-4 overflow-hidden">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="shimmer h-20 w-20 shrink-0 rounded-full" />
                  ))}
                </div>
              )}
              {hl.error && (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
                  <p className="text-sm font-medium text-red-700">{hl.error}</p>
                  <button type="button" onClick={() => retry("highlights")} className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white">
                    Try again
                  </button>
                </div>
              )}
              {hl.loaded && !hl.error && !hl.list.length && (
                <Empty icon={<StarIcon />} title="No highlights" text={`@${u} has no public story highlights.`} />
              )}
              {hl.list.length > 0 && (
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {hl.list.map((h) => (
                    <button key={h.id} type="button" onClick={() => openHighlight(h)} className="group flex w-20 shrink-0 flex-col items-center gap-2 sm:w-24">
                      <span className={`rounded-full p-[3px] ${selHl?.id === h.id ? "ig-grad" : "bg-slate-300 group-hover:bg-fuchsia-300"}`}>
                        <span className="block h-[68px] w-[68px] overflow-hidden rounded-full border-2 border-white bg-slate-200 sm:h-[80px] sm:w-[80px]">
                          {h.cover && <img src={h.cover} alt={h.title} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />}
                        </span>
                      </span>
                      <span className="w-full truncate text-center text-xs font-semibold text-slate-700">{h.title || "Highlight"}</span>
                    </button>
                  ))}
                </div>
              )}

              {selHl && (
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-900">
                    <StarIcon className="text-fuchsia-600" /> {selHl.title || "Highlight"}
                  </h3>
                  {hlStories.loading && <Skeleton n={4} />}
                  {hlStories.error && <p className="text-sm font-medium text-red-600">{hlStories.error}</p>}
                  {!hlStories.loading && !hlStories.error && !hlStories.items.length && (
                    <Empty icon={<StarIcon />} title="Nothing to download" text="Stories in this highlight could not be loaded." />
                  )}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                    {hlStories.items.map((m) => (
                      <MediaCard key={m.id} item={m} owner={u} onOpen={setModal} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {modal && <MediaModal item={modal} owner={u} onClose={() => setModal(null)} />}

      {dpOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={() => setDpOpen(false)}>
          <div className="relative max-h-full w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setDpOpen(false)}
              className="absolute -top-3 -right-3 z-10 rounded-full bg-white p-2 text-lg text-slate-800 shadow-lg"
              aria-label="Close"
            >
              <CloseIcon />
            </button>
            <img src={profile.avatar} alt={`${u} profile picture full size`} referrerPolicy="no-referrer" className="max-h-[75vh] w-full rounded-2xl bg-white object-contain" />
            <div className="mt-4 flex justify-center">
              <DownloadButton url={profile.avatar} filename={buildFilename(`${u}_profile_picture_hd`, profile.avatar, false)}>
                Download HD Photo
              </DownloadButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

