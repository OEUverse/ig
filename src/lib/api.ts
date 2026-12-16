import { RAPID } from "../config";

/* ───────────────────────── Types ───────────────────────── */

export interface Profile {
  id?: string;
  username: string;
  fullName: string;
  bio: string;
  avatar: string;
  avatarThumb: string;
  followers?: number;
  following?: number;
  posts?: number;
  isPrivate: boolean;
  isVerified: boolean;
  isBusiness: boolean;
  category?: string;
  externalUrl?: string;
  bioLinks: { title?: string; url: string }[];
  pronouns?: string;
}

export interface MediaItem {
  id: string;
  code?: string;
  caption: string;
  takenAt?: number;
  likes?: number;
  comments?: number;
  plays?: number;
  isVideo: boolean;
  videoUrl?: string;
  imageUrl?: string;
  children: MediaItem[];
  owner?: string;
}

export interface Highlight {
  id: string;
  title: string;
  cover: string;
}

export type Target =
  | { kind: "profile"; username: string; storyId?: string }
  | { kind: "media"; code: string; mediaType: "post" | "reel" }
  | { kind: "highlight"; id: string };

export class ApiError extends Error {
  status: number;
  fatal: boolean;
  constructor(message: string, status = 0, fatal = false) {
    super(message);
    this.status = status;
    this.fatal = fatal;
  }
}

/* ───────────────────────── Low-level request ───────────────────────── */

type Json = any; // eslint-disable-line @typescript-eslint/no-explicit-any

async function request(
  path: string,
  opts: { method: "GET" | "POST"; params?: Record<string, string | undefined> }
): Promise<Json> {
  const params: Record<string, string> = {};
  Object.entries(opts.params || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== "") params[k] = v;
  });

  const headers: Record<string, string> = {
    "x-rapidapi-key": RAPID.key,
    "x-rapidapi-host": RAPID.host,
  };
  const init: RequestInit = { method: opts.method, headers };
  let url = `https://${RAPID.host}${path}`;

  if (opts.method === "POST") {
    headers["Content-Type"] = "application/x-www-form-urlencoded";
    init.body = new URLSearchParams(params).toString();
  } else {
    url += `?${new URLSearchParams(params).toString()}`;
  }

  let res: Response;
  try {
    res = await fetch(url, init);
  } catch {
    throw new ApiError(
      "Network error. Please check your internet connection and try again.",
      0,
      false
    );
  }

  const text = await res.text();
  let json: Json = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = null;
  }

  if (!res.ok) {
    const apiMsg: string = (json && (json.message || json.error)) || "";
    if (res.status === 429 || /too many requests/i.test(apiMsg)) {
      throw new ApiError(
        "Server is busy right now (too many requests). Please wait a few seconds and try again.",
        429,
        true
      );
    }
    if (res.status === 401 || res.status === 403) {
      throw new ApiError(
        `The download service is temporarily unavailable (${res.status}). ${apiMsg}`.trim(),
        res.status,
        true
      );
    }
    if (res.status === 404) throw new ApiError("Nothing found for this link or username.", 404);
    throw new ApiError(apiMsg || `Request failed (${res.status}). Please try again.`, res.status);
  }

  if (json === null) throw new ApiError("Unexpected response from the server.", res.status);

  // Some endpoints answer 200 with an error payload
  if (typeof json === "object" && !Array.isArray(json)) {
    const m = String(json.message || json.error || "");
    if ((json.status === "error" || json.success === false || json.error) && m) {
      if (/private/i.test(m)) throw new ApiError("This account is private.", 200);
      if (/not found|no user|doesn.?t exist/i.test(m)) throw new ApiError("Account or post not found.", 404);
      throw new ApiError(m, 200);
    }
  }
  return json;
}

/* ───────────────────────── Generic JSON helpers ───────────────────────── */

const isObj = (v: Json): boolean => v !== null && typeof v === "object" && !Array.isArray(v);

function bfsFind(root: Json, pred: (o: Json) => boolean): Json | undefined {
  const queue: Json[] = [root];
  let guard = 0;
  while (queue.length && guard++ < 20000) {
    const cur = queue.shift();
    if (cur === null || typeof cur !== "object") continue;
    if (!Array.isArray(cur) && pred(cur)) return cur;
    for (const v of Array.isArray(cur) ? cur : Object.values(cur)) {
      if (v && typeof v === "object") queue.push(v);
    }
  }
  return undefined;
}

function bfsValue(root: Json, keys: string[]): Json | undefined {
  for (const key of keys) {
    const o = bfsFind(root, (x) => x[key] !== undefined && x[key] !== null && x[key] !== "");
    if (o) return o[key];
  }
  return undefined;
}

const num = (v: Json): number | undefined => {
  if (v === undefined || v === null || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

const str = (v: Json): string => (typeof v === "string" ? v : "");

function biggest(list: Json): string | undefined {
  if (!Array.isArray(list) || !list.length) return undefined;
  const withUrl = list.filter((x) => x && typeof x.url === "string");
  if (!withUrl.length) return undefined;
  withUrl.sort((a, b) => (Number(b.width) || 0) * (Number(b.height) || 0) - (Number(a.width) || 0) * (Number(a.height) || 0));
  return withUrl[0].url;
}

/* ───────────────────────── Normalisers ───────────────────────── */

export function normalizeProfile(json: Json): Profile {
  const u = bfsFind(
    json,
    (o) =>
      typeof o.username === "string" &&
      ("follower_count" in o ||
        "edge_followed_by" in o ||
        "biography" in o ||
        "full_name" in o ||
        "media_count" in o ||
        "profile_pic_url" in o)
  );
  if (!u) throw new ApiError("Account not found. Please check the username and try again.", 404);

  const hd =
    str(u.hd_profile_pic_url_info?.url) ||
    biggest(u.hd_profile_pic_versions) ||
    str(u.profile_pic_url_hd) ||
    str(u.profile_pic_url);

  const links: { title?: string; url: string }[] = [];
  if (Array.isArray(u.bio_links)) {
    u.bio_links.forEach((l: Json) => {
      const url = str(l?.url) || str(l?.lynx_url);
      if (url) links.push({ title: str(l?.title) || undefined, url });
    });
  }
  const external = str(u.external_url) || links[0]?.url || undefined;

  return {
    id: u.id !== undefined ? String(u.id) : u.pk !== undefined ? String(u.pk) : undefined,
    username: u.username,
    fullName: str(u.full_name),
    bio: str(u.biography),
    avatar: hd,
    avatarThumb: str(u.profile_pic_url) || hd,
    followers: num(u.follower_count ?? u.edge_followed_by?.count),
    following: num(u.following_count ?? u.edge_follow?.count),
    posts: num(u.media_count ?? u.edge_owner_to_timeline_media?.count),
    isPrivate: Boolean(u.is_private),
    isVerified: Boolean(u.is_verified),
    isBusiness: Boolean(u.is_business ?? u.is_business_account ?? u.is_professional_account),
    category: str(u.category) || str(u.category_name) || str(u.business_category_name) || undefined,
    externalUrl: external,
    bioLinks: links,
    pronouns: Array.isArray(u.pronouns) ? u.pronouns.join("/") : str(u.pronouns) || undefined,
  };
}

const SKIP_KEYS = new Set([
  "user",
  "owner",
  "coauthor_producers",
  "usertags",
  "clips_metadata",
  "music_metadata",
  "carousel_media",
  "edge_sidecar_to_children",
  "story_music_stickers",
  "reel_mentions",
]);

const looksLikeMedia = (o: Json): boolean =>
  Boolean(o.video_versions || o.image_versions2 || o.video_url || o.display_url || o.carousel_media || o.edge_sidecar_to_children);

function toItem(o: Json): MediaItem {
  const videoUrl: string | undefined = biggest(o.video_versions) || str(o.video_url) || undefined;
  const imageUrl: string | undefined =
    biggest(o.image_versions2?.candidates) ||
    str(o.display_url) ||
    biggest(o.display_resources?.slice?.().reverse?.()) ||
    str(o.thumbnail_src) ||
    str(o.thumbnail_url) ||
    undefined;

  let childNodes: Json[] = [];
  if (Array.isArray(o.carousel_media)) childNodes = o.carousel_media;
  else if (Array.isArray(o.edge_sidecar_to_children?.edges)) childNodes = o.edge_sidecar_to_children.edges.map((e: Json) => e.node);

  const cap =
    typeof o.caption === "string"
      ? o.caption
      : str(o.caption?.text) || str(o.edge_media_to_caption?.edges?.[0]?.node?.text) || str(o.title) || "";

  const code = str(o.code) || str(o.shortcode) || undefined;
  const id = String(o.pk ?? o.id ?? code ?? Math.random().toString(36).slice(2));

  return {
    id,
    code,
    caption: cap,
    takenAt: num(o.taken_at ?? o.taken_at_timestamp ?? o.device_timestamp),
    likes: num(o.like_count ?? o.edge_media_preview_like?.count ?? o.edge_liked_by?.count),
    comments: num(o.comment_count ?? o.edge_media_to_comment?.count ?? o.edge_media_preview_comment?.count),
    plays: num(o.play_count ?? o.ig_play_count ?? o.view_count ?? o.video_view_count ?? o.fb_play_count),
    isVideo: Boolean(videoUrl) || o.is_video === true || o.media_type === 2,
    videoUrl,
    imageUrl,
    children: childNodes.filter(isObj).map(toItem),
    owner: str(o.user?.username) || str(o.owner?.username) || undefined,
  };
}

export function collectMedia(root: Json): MediaItem[] {
  const out: MediaItem[] = [];
  const seen = new Set<string>();
  const visit = (node: Json, depth: number) => {
    if (!node || typeof node !== "object" || depth > 14) return;
    if (Array.isArray(node)) {
      node.forEach((n) => visit(n, depth + 1));
      return;
    }
    if (looksLikeMedia(node)) {
      const item = toItem(node);
      const hasMedia = item.videoUrl || item.imageUrl || item.children.length;
      if (hasMedia && !seen.has(item.id)) {
        seen.add(item.id);
        out.push(item);
      }
      return;
    }
    for (const [k, v] of Object.entries(node)) {
      if (SKIP_KEYS.has(k)) continue;
      visit(v, depth + 1);
    }
  };
  visit(root, 0);
  return out;
}

function firstUrl(o: Json): string {
  const q: Json[] = [o];
  let g = 0;
  while (q.length && g++ < 400) {
    const c = q.shift();
    if (!c || typeof c !== "object") continue;
    for (const [k, v] of Object.entries(c)) {
      if (typeof v === "string" && /^https?:\/\//.test(v) && (k === "url" || k === "uri" || /cdninstagram|fbcdn/.test(v))) return v;
      if (v && typeof v === "object") q.push(v);
    }
  }
  return "";
}

export function collectHighlights(root: Json): Highlight[] {
  const out: Highlight[] = [];
  const seen = new Set<string>();
  const visit = (node: Json, depth: number) => {
    if (!node || typeof node !== "object" || depth > 10) return;
    if (Array.isArray(node)) {
      node.forEach((n) => visit(n, depth + 1));
      return;
    }
    const idv = node.id ?? node.pk;
    if (idv !== undefined && "title" in node && typeof node.title === "string" && !looksLikeMedia(node)) {
      const id = String(idv);
      if (!seen.has(id)) {
        seen.add(id);
        out.push({ id, title: node.title, cover: firstUrl(node) });
      }
      return;
    }
    Object.values(node).forEach((v) => visit(v, depth + 1));
  };
  visit(root, 0);
  return out;
}

function findToken(root: Json): string | undefined {
  const more = bfsValue(root, ["more_available", "has_next_page", "has_more"]);
  if (more === false) return undefined;
  const t = bfsValue(root, ["pagination_token", "next_max_id", "end_cursor", "next_cursor", "max_id"]);
  return t !== undefined && t !== null && t !== "" ? String(t) : undefined;
}

/* ───────────────────────── Public API ───────────────────────── */

export async function fetchProfile(username: string): Promise<Profile> {
  const json = await request("/ig_get_fb_profile.php", { method: "POST", params: { username_or_url: username } });
  return normalizeProfile(json);
}

export async function fetchFeed(
  kind: "posts" | "reels",
  username: string,
  token?: string
): Promise<{ items: MediaItem[]; next?: string }> {
  const path = kind === "posts" ? "/get_ig_user_posts.php" : "/get_ig_user_reels.php";
  const json = await request(path, { method: "POST", params: { username_or_url: username, pagination_token: token } });
  const items = collectMedia(json);
  const next = items.length ? findToken(json) : undefined;
  return { items, next: next && next !== token ? next : undefined };
}

export async function fetchStories(username: string): Promise<MediaItem[]> {
  const json = await request("/get_ig_user_stories.php", { method: "POST", params: { username_or_url: username } });
  return collectMedia(json);
}

export async function fetchHighlights(username: string): Promise<Highlight[]> {
  const json = await request("/get_ig_user_highlights.php", { method: "POST", params: { username_or_url: username } });
  return collectHighlights(json);
}

export async function fetchHighlightStories(highlightId: string): Promise<MediaItem[]> {
  const tryId = async (id: string) => collectMedia(await request("/get_highlights_stories.php", { method: "POST", params: { highlight_id: id } }));
  const bare = highlightId.replace(/^highlight:/, "");
  let items = await tryId(highlightId);
  if (!items.length) items = await tryId(highlightId.startsWith("highlight:") ? bare : `highlight:${bare}`);
  return items;
}

export async function fetchMedia(code: string, mediaType: "post" | "reel"): Promise<MediaItem> {
  const attempts: Array<() => Promise<Json>> = [
    () => request("/get_media_data.php", { method: "GET", params: { reel_post_code_or_url: code, media_type: mediaType } }),
    () =>
      request("/get_media_data.php", {
        method: "GET",
        params: { reel_post_code_or_url: code, media_type: mediaType === "reel" ? "post" : "reel" },
      }),
    () => request("/get_media_data_v2.php", { method: "GET", params: { media_code: code } }),
  ];
  let lastErr: unknown;
  for (const run of attempts) {
    try {
      const items = collectMedia(await run());
      if (items.length) return items[0];
    } catch (e) {
      lastErr = e;
      if (e instanceof ApiError && e.fatal) throw e;
    }
  }
  if (lastErr instanceof ApiError) throw lastErr;
  throw new ApiError("Could not find downloadable media. The post may be private, deleted or unavailable.", 404);
}

/* ───────────────────────── Input parsing ───────────────────────── */

const RESERVED = new Set(["explore", "accounts", "direct", "about", "legal", "developer", "directory", "web", "challenge", "p", "reel", "reels", "tv", "stories", "s"]);

export function parseInput(raw: string): Target | null {
  const input = raw.trim();
  if (!input) return null;

  if (/instagram\.com|instagr\.am/i.test(input)) {
    let path = "";
    try {
      const u = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`);
      path = u.pathname;
    } catch {
      return null;
    }
    const seg = path.split("/").filter(Boolean);
    if (!seg.length) return null;

    // /username/p/CODE  or /username/reel/CODE
    if (seg.length >= 3 && ["p", "reel", "tv"].includes(seg[1])) {
      return { kind: "media", code: seg[2], mediaType: seg[1] === "p" ? "post" : "reel" };
    }
    if (["p", "reel", "reels", "tv"].includes(seg[0]) && seg[1]) {
      return { kind: "media", code: seg[1], mediaType: seg[0] === "p" ? "post" : "reel" };
    }
    if (seg[0] === "stories") {
      if (seg[1] === "highlights" && seg[2]) return { kind: "highlight", id: seg[2] };
      if (seg[1]) return { kind: "profile", username: seg[1], storyId: seg[2] };
      return null;
    }
    if (RESERVED.has(seg[0].toLowerCase())) return null;
    return { kind: "profile", username: seg[0] };
  }

  const name = input.replace(/^@/, "").replace(/\/+$/, "");
  if (/^[A-Za-z0-9._]{1,30}$/.test(name)) return { kind: "profile", username: name };
  return null;
}

/* ───────────────────────── Formatting ───────────────────────── */

export function fmt(n?: number): string {
  if (n === undefined || n === null) return "—";
  if (n >= 1e9) return `${(n / 1e9).toFixed(1).replace(/\.0$/, "")}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1e4) return `${(n / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
  return n.toLocaleString("en-US");
}
