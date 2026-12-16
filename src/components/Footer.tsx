import { Link } from "../lib/router";
import { SITE } from "../config";
import { TOOLS } from "../data/content";
import { Logo } from "./Icons";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo size={34} />
            <span className="text-lg font-extrabold text-white">{SITE.name}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            The free online Instagram downloader. Save reels, videos, photos, stories, highlights and HD profile pictures
            from public accounts – no login, no app.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Tools</h3>
          <ul className="space-y-2 text-sm">
            {TOOLS.map((t) => (
              <li key={t.path}>
                <Link to={t.path} className="hover:text-white">{t.h1}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Help</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/how-to-use" className="hover:text-white">How to Use</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/terms-of-service" className="hover:text-white">Terms of Service</Link></li>
            <li><Link to="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
            <li><Link to="/dmca" className="hover:text-white">DMCA</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs leading-relaxed text-slate-500">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved. {SITE.name} is not affiliated with, endorsed by or
          connected to Instagram or Meta Platforms, Inc. Instagram is a registered trademark of Meta Platforms, Inc. Only
          download content you own or have permission to use.
        </div>
      </div>
    </footer>
  );
}
