function extFromUrl(url: string, fallback: string): string {
  try {
    const p = new URL(url).pathname;
    const m = p.match(/\.([a-zA-Z0-9]{2,4})$/);
    if (m) return m[1].toLowerCase();
  } catch {
    /* ignore */
  }
  return fallback;
}

export function buildFilename(base: string, url: string, isVideo: boolean): string {
  const clean = base.replace(/[^a-zA-Z0-9._-]+/g, "_").replace(/^_+|_+$/g, "") || "instagram";
  return `${clean}.${extFromUrl(url, isVideo ? "mp4" : "jpg")}`;
}

function saveBlob(blob: Blob, filename: string) {
  const href = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(href), 4000);
}

async function tryFetch(url: string): Promise<Blob> {
  const res = await fetch(url, { referrerPolicy: "no-referrer" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.blob();
}

/**
 * Downloads a remote file. Tries a direct fetch first, then a CORS proxy,
 * and finally opens the file in a new tab so the user can save it manually.
 * Returns "saved" or "opened".
 */
export async function downloadFile(url: string, filename: string): Promise<"saved" | "opened"> {
  const attempts = [url, `https://corsproxy.io/?url=${encodeURIComponent(url)}`];
  for (const u of attempts) {
    try {
      const blob = await tryFetch(u);
      if (blob.size > 0) {
        saveBlob(blob, filename);
        return "saved";
      }
    } catch {
      /* try next */
    }
  }
  window.open(url, "_blank", "noopener,noreferrer");
  return "opened";
}
