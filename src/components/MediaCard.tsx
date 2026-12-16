import type { MediaItem } from "../lib/api";
import { fmt } from "../lib/api";
import { buildFilename } from "../lib/download";
import DownloadButton from "./DownloadButton";
import { CommentIcon, EyeIcon, HeartIcon, ImageIcon, LayersIcon, PlayIcon } from "./Icons";

export const mainUrl = (m: MediaItem): string | undefined => m.videoUrl || m.imageUrl;

export default function MediaCard({ item, owner, onOpen }: { item: MediaItem; owner: string; onOpen: (m: MediaItem) => void }) {
  const isCarousel = item.children.length > 1;
  const thumb = item.imageUrl || item.children[0]?.imageUrl;
  const dl = mainUrl(item) || item.children[0]?.videoUrl || item.children[0]?.imageUrl;
  const isVideo = item.isVideo || (isCarousel ? false : Boolean(item.children[0]?.isVideo));

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(item)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onOpen(item)}
      className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-xl bg-slate-200 shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg"
    >
      {thumb ? (
        <img
          src={thumb}
          alt={item.caption ? item.caption.slice(0, 90) : "Instagram media"}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-4xl text-slate-400">
          {isVideo ? <PlayIcon /> : <ImageIcon />}
        </div>
      )}

      <div className="absolute right-2 top-2 flex gap-1.5 text-sm text-white drop-shadow">
        {isCarousel && <LayersIcon />}
        {isVideo && <PlayIcon />}
      </div>

      {item.plays !== undefined && isVideo && (
        <div className="absolute bottom-12 left-2 flex items-center gap-1 rounded-md bg-black/55 px-1.5 py-0.5 text-[11px] font-semibold text-white">
          <EyeIcon /> {fmt(item.plays)}
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-1/2 items-start justify-start bg-gradient-to-b from-black/40 to-transparent p-2 text-[11px] font-semibold text-white group-hover:flex sm:flex-col sm:gap-0.5">
        {item.likes !== undefined && (
          <span className="flex items-center gap-1"><HeartIcon /> {fmt(item.likes)}</span>
        )}
        {item.comments !== undefined && (
          <span className="flex items-center gap-1"><CommentIcon /> {fmt(item.comments)}</span>
        )}
      </div>

      {dl && (
        <div className="absolute inset-x-2 bottom-2">
          {isCarousel ? (
            <button
              type="button"
              className="w-full rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-900 shadow hover:bg-white"
              onClick={(e) => {
                e.stopPropagation();
                onOpen(item);
              }}
            >
              View {item.children.length} items
            </button>
          ) : (
            <DownloadButton
              url={dl}
              filename={buildFilename(`${owner}_${item.code || item.id}`, dl, isVideo)}
              variant="small"
              className="w-full"
              stopPropagation
            >
              {isVideo ? "Video" : "Photo"}
            </DownloadButton>
          )}
        </div>
      )}
    </div>
  );
}
