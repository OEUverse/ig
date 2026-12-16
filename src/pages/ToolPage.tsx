import { useMemo } from "react";
import type { ToolPage as Tool } from "../data/content";
import { TOOLS } from "../data/content";
import { SITE } from "../config";
import { Link } from "../lib/router";
import { appSchema, breadcrumbSchema, faqSchema, howToSchema, useSeo } from "../lib/seo";
import AdSlot from "../components/AdSlot";
import Downloader from "../components/Downloader";
import FaqList from "../components/FaqList";
import { BoltIcon, PhoneIcon, ShieldIcon, StarIcon, UserIcon, ImageIcon, FilmIcon, ClockIcon } from "../components/Icons";

const FEATURE_ICONS = [FilmIcon, ImageIcon, ClockIcon, UserIcon, StarIcon, ShieldIcon];

export default function ToolPage({ tool }: { tool: Tool }) {
  const ld = useMemo(
    () => [
      appSchema(tool.h1, tool.description, tool.path),
      faqSchema(tool.faqs),
      howToSchema(`How to use the ${tool.h1}`, tool.steps),
      breadcrumbSchema(tool.path === "/" ? [{ name: "Home", path: "/" }] : [{ name: "Home", path: "/" }, { name: tool.h1, path: tool.path }]),
    ],
    [tool]
  );
  useSeo({ title: tool.title, description: tool.description, keywords: tool.keywords, path: tool.path, jsonLd: ld });

  return (
    <>
      {/* HERO */}
      <section className="hero-bg relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 text-center sm:pt-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-fuchsia-700 shadow-sm ring-1 ring-fuchsia-100">
            <span aria-hidden>{tool.emoji}</span> 100% Free · No Login · HD Quality
          </span>
          <h1 className="mx-auto mt-5 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            {tool.h1} <span className="ig-text block sm:inline">{tool.highlight}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Download Instagram reels, videos, photos, stories, highlights and profile pictures. Paste a link or type a username.
          </p>

          <div className="mt-8">
            <Downloader key={tool.path} placeholder={tool.placeholder} button={tool.button} initialTab={tool.initialTab} />
          </div>

          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
            <li className="flex items-center gap-2"><BoltIcon className="text-lg text-amber-500" /> Lightning fast</li>
            <li className="flex items-center gap-2"><ShieldIcon className="text-lg text-emerald-500" /> Safe & private</li>
            <li className="flex items-center gap-2"><PhoneIcon className="text-lg text-sky-500" /> Mobile friendly</li>
            <li className="flex items-center gap-2"><UserIcon className="text-lg text-fuchsia-500" /> Anonymous</li>
          </ul>
        </div>
      </section>

      <AdSlot slot="tool-top" className="mt-8" />

      {/* TOOL SWITCHER */}
      <section className="mx-auto mt-12 max-w-6xl px-4" aria-labelledby="tools-h">
        <h2 id="tools-h" className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
          All-in-one Instagram download tools
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.filter((t) => t.path !== tool.path).map((t) => (
            <Link
              key={t.path}
              to={t.path}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-fuchsia-300 hover:shadow-lg"
            >
              <div className="text-3xl">{t.emoji}</div>
              <h3 className="mt-3 font-bold text-slate-900 group-hover:text-fuchsia-700">{t.h1}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-slate-500">{t.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ABOUT TOOL (SEO content) */}
      <section className="mx-auto mt-16 max-w-4xl px-4">
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          What is the {tool.h1}?
        </h2>
        <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-600 sm:text-base">
          {tool.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      {/* HOW TO */}
      <section className="mx-auto mt-16 max-w-6xl px-4" aria-labelledby="how-h">
        <h2 id="how-h" className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
          How to use {tool.h1}
        </h2>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tool.steps.map((s, i) => (
            <li key={s.title} className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="ig-grad flex h-10 w-10 items-center justify-center rounded-xl text-lg font-extrabold text-white">{i + 1}</span>
              <h3 className="mt-4 font-bold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-center text-sm text-slate-500">
          Need more help? Read the <Link to="/how-to-use" className="font-semibold text-fuchsia-700 hover:underline">full guide</Link>.
        </p>
      </section>

      <AdSlot slot="tool-middle" className="mt-14" />

      {/* FEATURES */}
      <section className="mx-auto mt-14 max-w-6xl px-4" aria-labelledby="feat-h">
        <h2 id="feat-h" className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Why use {SITE.name}?
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tool.features.map((f, i) => {
            const Icon = FEATURE_ICONS[i % FEATURE_ICONS.length];
            return (
              <div key={f.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-fuchsia-50 text-xl text-fuchsia-600">
                  <Icon />
                </span>
                <h3 className="mt-4 font-bold text-slate-900">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-16 max-w-3xl px-4" aria-labelledby="faq-h">
        <h2 id="faq-h" className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Frequently asked questions
        </h2>
        <div className="mt-8">
          <FaqList faqs={tool.faqs} />
        </div>
        <p className="mt-5 text-center text-sm text-slate-500">
          More answers on the <Link to="/faq" className="font-semibold text-fuchsia-700 hover:underline">FAQ page</Link>.
        </p>
      </section>

      <AdSlot slot="tool-bottom" className="mt-14" />
    </>
  );
}
