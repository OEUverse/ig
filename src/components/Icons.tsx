import type { ReactNode, SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (children: ReactNode, p: P, fill = false) => (
  <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill={fill ? "currentColor" : "none"}
    stroke={fill ? "none" : "currentColor"}
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    {children}
  </svg>
);

export const DownloadIcon = (p: P) => base(<><path d="M12 3v12" /><path d="m7 11 5 5 5-5" /><path d="M5 21h14" /></>, p);
export const PlayIcon = (p: P) => base(<path d="M8 5v14l11-7z" />, p, true);
export const ImageIcon = (p: P) => base(<><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="9" cy="9" r="1.6" /><path d="m21 15-4.5-4.5L6 21" /></>, p);
export const LayersIcon = (p: P) => base(<><rect x="8" y="8" width="13" height="13" rx="2.5" /><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-8A2.5 2.5 0 0 0 3 5.5v8A2.5 2.5 0 0 0 5.5 16H8" /></>, p);
export const VerifiedIcon = (p: P) => base(<path d="M12 1.8 14.6 4l3.4-.2.9 3.3 3 1.6-1 3.2 1 3.2-3 1.6-.9 3.3-3.4-.2L12 22.2 9.4 20l-3.4.2-.9-3.3-3-1.6 1-3.2-1-3.2 3-1.6.9-3.3L9.4 4zM10.7 15.6l6-6-1.3-1.3-4.7 4.7-2.1-2.1-1.3 1.3z" fillRule="evenodd" />, p, true);
export const LockIcon = (p: P) => base(<><rect x="4" y="11" width="16" height="10" rx="2.5" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>, p);
export const CopyIcon = (p: P) => base(<><rect x="9" y="9" width="12" height="12" rx="2.5" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></>, p);
export const CheckIcon = (p: P) => base(<path d="m4 12.5 5 5L20 6.5" />, p);
export const ExternalIcon = (p: P) => base(<><path d="M14 4h6v6" /><path d="M20 4 10 14" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>, p);
export const SearchIcon = (p: P) => base(<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>, p);
export const MenuIcon = (p: P) => base(<><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>, p);
export const CloseIcon = (p: P) => base(<><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>, p);
export const ChevronIcon = (p: P) => base(<path d="m6 9 6 6 6-6" />, p);
export const HeartIcon = (p: P) => base(<path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5 6.5 5c2 0 3.5 1.1 5.5 3.2C14 6.100 15.500 5 17.500 5 21 5 22.800 8.600 21.500 11.800 19.500 16.400 12 21 12 21z" />, p);
export const CommentIcon = (p: P) => base(<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />, p);
export const EyeIcon = (p: P) => base(<><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>, p);
export const PasteIcon = (p: P) => base(<><rect x="6" y="5" width="12" height="16" rx="2.5" /><path d="M9 5.5V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1.500" /></>, p);
export const ShieldIcon = (p: P) => base(<><path d="M12 3 4 6v6c0 4.500 3.200 8 8 9 4.800-1 8-4.500 8-9V6z" /><path d="m9 12 2 2 4-4" /></>, p);
export const BoltIcon = (p: P) => base(<path d="M13 2 4 14h7l-1 8 9-12h-7z" />, p);
export const PhoneIcon = (p: P) => base(<><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M11 18h2" /></>, p);
export const UserIcon = (p: P) => base(<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.500-7 8-7s8 3 8 7" /></>, p);
export const ClockIcon = (p: P) => base(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>, p);
export const StarIcon = (p: P) => base(<path d="m12 3 2.800 5.700 6.200.9-4.500 4.400 1.100 6.200L12 17.200 6.400 20.200l1.100-6.200L3 9.600l6.200-.9z" />, p);
export const GridIcon = (p: P) => base(<><rect x="3" y="3" width="7" height="7" rx="1.500" /><rect x="14" y="3" width="7" height="7" rx="1.500" /><rect x="3" y="14" width="7" height="7" rx="1.500" /><rect x="14" y="14" width="7" height="7" rx="1.500" /></>, p);
export const FilmIcon = (p: P) => base(<><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M3 9h18" /><path d="m8 3 3 6" /><path d="m14 3 3 6" /><path d="M10.500 13.500v4l3.500-2z" /></>, p);
export const ExpandIcon = (p: P) => base(<><path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="m21 3-7 7" /><path d="m3 21 7-7" /></>, p);

export const Logo = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <defs>
      <linearGradient id="lg" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#feda75" />
        <stop offset=".3" stopColor="#fa7e1e" />
        <stop offset=".55" stopColor="#d62976" />
        <stop offset=".8" stopColor="#962fbf" />
        <stop offset="1" stopColor="#4f5bd5" />
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="13" fill="url(#lg)" />
    <path d="M24 11v18" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    <path d="m16 22 8 8 8-8" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M13 37h22" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
  </svg>
);
