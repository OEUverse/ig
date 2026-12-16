import { useEffect, useState } from "react";
import type { MediaItem } from "../lib/api";
import { fmt } from "../lib/api";
import { buildFilename, downloadFile } from "../lib/download";
import DownloadButton from "./DownloadButton";
import { CloseIcon, CommentIcon, ExternalIcon, EyeIcon, HeartIcon } from "./Icons";

export default function MediaModal({ item, owner, onClose }: { item: MediaItem; owner: string; onClose: () => void }) {
  const slides = item.children.length > 1 ? item.children : [item];
  const [idx, setIdx] = useState(0);
  const [allBusy, setAllBusy] = useState(false);
  const cur = slides[idx];
  const base = `${owner}_${item.code || item.id}`;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIdx((i) => Math.min(slides.length - 1, i + 1));
      if (e.key === "ArrowLeft") setIdx((i) => Math.max(0, i - 1));
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, slides.length]);

  const downloadAll = async () => {
    setAllBusy(true);
    for (let i = 0; i < slides.length; i++) {
      const s = slides[i];
      const u = s.videoUrl || s.imageUrl;
      if (u) {
        await downloadFile(u, buildFilename(`${base}_${i + 1}`, u, s.isVideo));
        await new Promise((r) => setTimeout(r, 500));
      }
    }
    setAllBusy(false);
  };

  const curUrl = cur.videoUrl || cur.imageUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Media preview"
    >
      <div
        className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-black md:max-h-[90vh]">
          {cur.videoUrl ? (
            <video
              key={cur.videoUrl}
              src={cur.videoUrl}
              poster={cur.imageUrl}
              controls
              playsInline
              autoPlay
              loop
              className="max-h-[56vh] w-full object-contain md:max-h-[88vh]"
            />
          ) : cur.imageUrl ? (
            <img src={cur.imageUrl} alt="Instagram media preview" referrerPolicy="no-referrer" className="max-h-[56vh] w-full object-contain md:max-h-[88vh]" />
          ) : (
            <p className="text-sm text-slate-300">Preview unavailable</p>
          )}

          {slides.length > 1 && (
            <>
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => setIdx(idx - 1)}
                className="absolute left-2 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full bg-white/90 font-bold text-slate-900 shadow disabled:opacity-30"
                aria-label="Previous"
              >
                ‹
              </button>
              <button
                type="button"
                disabled={idx === slides.length - 1}
                onClick={() => setIdx(idx + 1)}
                className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full bg-white/90 font-bold text-slate-900 shadow disabled:opacity-30"
                aria-label="Next"
              >
                ›
              </button>
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                {slides.map((_, i) => (
                  <span key={i} className={`h-1.5 w-1.5 rounded-full ${i === idx ? "bg-white" : "bg-white/40"}`} />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="flex w-full flex-col gap-4 overflow-y-auto p-5 md:w-80">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-slate-900">@{owner}</p>
              {slides.length > 1 && (
                <p className="text-xs text-slate-500">
                  Item {idx + 1} of {slides.length}
                </p>
              )}
            </div>
            <button type="button" onClick={onClose} className="rounded-full p-1.5 text-xl text-slate-500 hover:bg-slate-100" aria-label="Close preview">
              <CloseIcon />
            </button>
          </div>

          {(item.likes !== undefined || item.comments !== undefined || item.plays !== undefined) && (
            <div className="flex flex-wrap gap-3 text-sm text-slate-600">
              {item.likes !== undefined && <span className="flex items-center gap-1"><HeartIcon /> {fmt(item.likes)}</span>}
              {item.comments !== undefined && <span className="flex items-center gap-1"><CommentIcon /> {fmt(item.comments)}</span>}
              {item.plays !== undefined && <span className="flex items-center gap-1"><EyeIcon /> {fmt(item.plays)}</span>}
            </div>
          )}

          {item.caption && (
            <p className="max-h-40 overflow-y-auto whitespace-pre-line break-words text-sm leading-relaxed text-slate-700">{item.caption}</p>
          )}
          {item.takenAt && (
            <p className="text-xs text-slate-400">
              Posted {new Date((item.takenAt > 1e12 ? item.takenAt / 1000 : item.takenAt) * 1000).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
            </p>
          )}

          <div className="mt-auto flex flex-col gap-2.5">
            {cur.videoUrl && (
              <DownloadButton url={cur.videoUrl} filename={buildFilename(`${base}${slides.length > 1 ? `_${idx + 1}` : ""}`, cur.videoUrl, true)}>
                Download Video (MP4)
              </DownloadButton>
            )}
            {cur.imageUrl && (
              <DownloadButton
                url={cur.imageUrl}
                variant={cur.videoUrl ? "ghost" : "primary"}
                filename={buildFilename(`${base}${slides.length > 1 ? `_${idx + 1}` : ""}${cur.videoUrl ? "_thumb" : ""}`, cur.imageUrl, false)}
              >
                {cur.videoUrl ? "Download Thumbnail" : "Download Photo (HD)"}
              </DownloadButton>
            )}
            {slides.length > 1 && (
              <button
                type="button"
                onClick={downloadAll}
                disabled={allBusy}
                className="rounded-xl border border-fuchsia-300 bg-fuchsia-50 px-4 py-2.5 text-sm font-semibold text-fuchsia-700 hover:bg-fuchsia-100 disabled:opacity-60"
              >
                {allBusy ? "Downloading all…" : `Download all ${slides.length} items`}
              </button>
            )}
            {item.code && (
              <a
                href={`https://www.instagram.com/p/${item.code}/`}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500 hover:text-fuchsia-700"
              >
                Open on Instagram <ExternalIcon />
              </a>
            )}
            {!curUrl && <p className="text-xs text-red-500">No downloadable file found for this item.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
