import { useMemo, useState, type ReactNode } from "react";
import { FAQS, STEPS, TOOLS } from "../data/content";
import { SITE } from "../config";
import { Link } from "../lib/router";
import { breadcrumbSchema, faqSchema, howToSchema, useSeo } from "../lib/seo";
import AdSlot from "../components/AdSlot";
import FaqList from "../components/FaqList";

function PageShell({ title, subtitle, path, children, wide = false }: { title: string; subtitle?: string; path: string; children: ReactNode; wide?: boolean }) {
  return (
    <>
      <section className="hero-bg border-b border-slate-200/60">
        <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:py-16">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs font-medium text-slate-500">
            <Link to="/" className="hover:text-fuchsia-700">Home</Link> <span className="mx-1">/</span> <span className="text-slate-700">{title}</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{title}</h1>
          {subtitle && <p className="mx-auto mt-3 max-w-2xl text-slate-600">{subtitle}</p>}
        </div>
      </section>
      <AdSlot slot={`page-${path}`} className="mt-8" minHeight={90} />
      <article className={`mx-auto mt-10 px-4 ${wide ? "max-w-5xl" : "max-w-3xl"}`}>{children}</article>
      <AdSlot slot={`page-bottom-${path}`} className="mt-12" minHeight={90} />
    </>
  );
}

const H2 = ({ children }: { children: ReactNode }) => <h2 className="mb-3 mt-10 text-xl font-extrabold text-slate-900 sm:text-2xl">{children}</h2>;
const P = ({ children }: { children: ReactNode }) => <p className="mb-4 text-[15px] leading-relaxed text-slate-600 sm:text-base">{children}</p>;
const UL = ({ items }: { items: ReactNode[] }) => (
  <ul className="mb-4 list-disc space-y-2 pl-6 text-[15px] leading-relaxed text-slate-600 sm:text-base">
    {items.map((i, k) => (
      <li key={k}>{i}</li>
    ))}
  </ul>
);

/* ─────────────── How to use ─────────────── */
export function HowToUsePage() {
  const path = "/how-to-use";
  const ld = useMemo(
    () => [
      howToSchema("How to download Instagram photos, videos, reels and stories", STEPS),
      breadcrumbSchema([{ name: "Home", path: "/" }, { name: "How to Use", path }]),
    ],
    []
  );
  useSeo({
    title: "How to Use – Download Instagram Reels, Stories, Photos & DP Step by Step",
    description: `Step-by-step guide for ${SITE.name}: learn how to download Instagram reels, videos, photos, stories, highlights and profile pictures on Android, iPhone and PC.`,
    path,
    keywords: "how to download instagram reels, how to download instagram stories, how to save instagram video, instagram downloader guide",
    jsonLd: ld,
  });

  return (
    <PageShell title="How to Use" subtitle="Download anything from public Instagram accounts in four simple steps." path={path}>
      <ol className="space-y-5">
        {STEPS.map((s, i) => (
          <li key={s.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="ig-grad flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg font-extrabold text-white">{i + 1}</span>
            <div>
              <h2 className="font-bold text-slate-900">{s.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-base">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <H2>What can I download?</H2>
      <div className="grid gap-4 sm:grid-cols-2">
        {TOOLS.map((t) => (
          <Link key={t.path} to={t.path} className="rounded-2xl border border-slate-200 bg-white p-4 hover:border-fuchsia-300 hover:shadow-md">
            <p className="font-bold text-slate-900">{t.emoji} {t.h1}</p>
            <p className="mt-1 text-sm text-slate-500">{t.steps[0]?.text}</p>
          </Link>
        ))}
      </div>

      <H2>How to copy an Instagram link</H2>
      <UL
        items={[
          <><strong>Post or Reel:</strong> tap the paper-plane / ⋯ icon → “Copy link”.</>,
          <><strong>Profile, stories, DP:</strong> just type the username, e.g. <code className="rounded bg-slate-100 px-1.5 py-0.5">@instagram</code>, or copy the profile link from the ⋯ menu.</>,
          <><strong>Highlight:</strong> open the highlight, tap ⋯ → “Copy link”, then paste it here.</>,
        ]}
      />

      <H2>Where do my downloads go?</H2>
      <UL
        items={[
          <><strong>Android (Chrome):</strong> Files → Downloads. Use the Chrome menu → Downloads to find it quickly.</>,
          <><strong>iPhone / iPad (Safari):</strong> tap the “aA” / download arrow in Safari’s address bar → Downloads, or open the Files app → Downloads. Videos can then be saved to Photos via the Share button.</>,
          <><strong>Windows / Mac:</strong> your browser’s default Downloads folder (Ctrl + J / ⌘ + Shift + J opens the list).</>,
        ]}
      />

      <H2>Troubleshooting</H2>
      <UL
        items={[
          "Make sure the Instagram account is public. Private accounts can’t be downloaded.",
          "Check that the link is complete and not shortened. Remove extra text before the URL.",
          "If the file opens in a new tab, long-press (mobile) or right-click (desktop) the media and choose Save.",
          "Wait a few seconds and try again if you see a “server busy” message.",
        ]}
      />
      <P>
        Still stuck? Visit our <Link to="/faq" className="font-semibold text-fuchsia-700 hover:underline">FAQ</Link> or{" "}
        <Link to="/contact" className="font-semibold text-fuchsia-700 hover:underline">contact us</Link>.
      </P>
    </PageShell>
  );
}

/* ─────────────── FAQ ─────────────── */
export function FaqPage() {
  const path = "/faq";
  const ld = useMemo(() => [faqSchema(FAQS), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "FAQ", path }])], []);
  useSeo({
    title: "FAQ – Frequently Asked Questions About the Instagram Downloader",
    description: `Answers to the most common questions about ${SITE.name}: is it free, is it safe, how to download reels, stories, highlights and profile pictures, private accounts and more.`,
    path,
    keywords: "instagram downloader faq, is instagram downloader safe, instagram download questions",
    jsonLd: ld,
  });
  return (
    <PageShell title="Frequently Asked Questions" subtitle="Everything you need to know about downloading from Instagram with our tool." path={path}>
      <FaqList faqs={FAQS} />
      <P>
        <span className="mt-6 block">
          Didn’t find your answer? <Link to="/contact" className="font-semibold text-fuchsia-700 hover:underline">Contact us</Link> – we reply within 48 hours.
        </span>
      </P>
    </PageShell>
  );
}

/* ─────────────── About ─────────────── */
export function AboutPage() {
  const path = "/about";
  useSeo({
    title: "About Us",
    description: `Learn about ${SITE.name} – a free, privacy-friendly online tool for downloading public Instagram photos, videos, reels, stories, highlights and profile pictures.`,
    path,
    jsonLd: breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path }]),
  });
  return (
    <PageShell title="About Us" subtitle={`The story behind ${SITE.name}.`} path={path}>
      <P>
        {SITE.name} is a free web tool that helps people save public Instagram content for personal, offline use – reels, videos, photos, carousels,
        stories, highlights and full-size profile pictures. We built it because existing downloaders were slow, cluttered with pop-ups, or asked for logins.
      </P>
      <H2>Our mission</H2>
      <P>Make downloading public media simple, fast and safe for everyone – on any phone, tablet or computer, without installing anything.</P>
      <H2>What makes us different</H2>
      <UL
        items={[
          "No registration, no Instagram login, no password – ever.",
          "Clean, mobile-first interface with no misleading buttons.",
          "HD quality files straight from Instagram’s servers.",
          "We never store the media you download.",
          "Respect for creators: public content only, with clear copyright guidance.",
        ]}
      />
      <H2>Important notice</H2>
      <P>
        {SITE.name} is an independent service. We are not affiliated with, authorised, maintained, sponsored or endorsed by Instagram or Meta Platforms, Inc.
        All trademarks belong to their respective owners. Please read our <Link to="/disclaimer" className="font-semibold text-fuchsia-700 hover:underline">Disclaimer</Link> and{" "}
        <Link to="/terms-of-service" className="font-semibold text-fuchsia-700 hover:underline">Terms of Service</Link>.
      </P>
    </PageShell>
  );
}

/* ─────────────── Contact ─────────────── */
export function ContactPage() {
  const path = "/contact";
  useSeo({
    title: "Contact Us",
    description: `Get in touch with the ${SITE.name} team for support, feedback, business enquiries or copyright (DMCA) requests.`,
    path,
    jsonLd: breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path }]),
  });
  const [f, setF] = useState({ name: "", email: "", subject: "General question", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${f.name}\nEmail: ${f.email}\n\n${f.message}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`[${SITE.name}] ${f.subject}`)}&body=${encodeURIComponent(body)}`;
  };
  const input = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-200";
  return (
    <PageShell title="Contact Us" subtitle="Questions, feedback or a problem? We’d love to hear from you." path={path}>
      <div className="grid gap-8 md:grid-cols-5">
        <form onSubmit={submit} className="space-y-4 md:col-span-3">
          <div>
            <label htmlFor="c-name" className="mb-1 block text-sm font-semibold text-slate-700">Your name</label>
            <input id="c-name" required className={input} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          </div>
          <div>
            <label htmlFor="c-email" className="mb-1 block text-sm font-semibold text-slate-700">Email address</label>
            <input id="c-email" type="email" required className={input} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          </div>
          <div>
            <label htmlFor="c-sub" className="mb-1 block text-sm font-semibold text-slate-700">Subject</label>
            <select id="c-sub" className={input} value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })}>
              {["General question", "Report a bug", "Feature request", "Business / advertising", "Copyright / DMCA"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="c-msg" className="mb-1 block text-sm font-semibold text-slate-700">Message</label>
            <textarea id="c-msg" required rows={6} className={input} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
          </div>
          <button type="submit" className="ig-grad rounded-xl px-6 py-3 text-sm font-bold text-white shadow-lg hover:brightness-110">
            Send message
          </button>
          <p className="text-xs text-slate-500">This opens your email app with the message pre-filled.</p>
        </form>
        <aside className="space-y-4 md:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-bold text-slate-900">Email</h2>
            <a href={`mailto:${SITE.email}`} className="mt-1 block break-all text-sm font-semibold text-fuchsia-700 hover:underline">{SITE.email}</a>
            <p className="mt-2 text-sm text-slate-500">We usually reply within 48 hours.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-bold text-slate-900">Quick help</h2>
            <ul className="mt-2 space-y-1.5 text-sm">
              <li><Link to="/how-to-use" className="text-fuchsia-700 hover:underline">How to use the tool</Link></li>
              <li><Link to="/faq" className="text-fuchsia-700 hover:underline">Read the FAQ</Link></li>
              <li><Link to="/dmca" className="text-fuchsia-700 hover:underline">Copyright / DMCA</Link></li>
            </ul>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}

/* ─────────────── Legal pages ─────────────── */
function Legal({ path, title, description, children }: { path: string; title: string; description: string; children: ReactNode }) {
  useSeo({ title, description, path, jsonLd: breadcrumbSchema([{ name: "Home", path: "/" }, { name: title, path }]) });
  return (
    <PageShell title={title} subtitle={`Last updated: ${SITE.lastUpdated}`} path={path}>
      {children}
    </PageShell>
  );
}

export function PrivacyPage() {
  return (
    <Legal path="/privacy-policy" title="Privacy Policy" description={`How ${SITE.name} handles data, cookies, Google AdSense advertising and third-party services.`}>
      <P>Your privacy matters. This policy explains what information {SITE.name} (“we”, “us”) collects when you use this website and how it is used.</P>
      <H2>1. Information we do not collect</H2>
      <UL items={["We do not require registration and do not collect your name or email unless you contact us.", "We never ask for your Instagram username or password.", "We do not store, host or archive the media you download – files are delivered directly from Instagram’s servers."]} />
      <H2>2. Information processed automatically</H2>
      <P>
        When you search for a username or paste a link, that input is sent to a third-party data provider to retrieve the public information. We do not keep a
        history of searches on our own servers. Like most websites, standard technical data (IP address, browser type, device, pages visited) may be processed by
        our hosting provider and analytics/advertising partners.
      </P>
      <H2>3. Cookies and Google AdSense</H2>
      <P>
        We use Google AdSense to display ads. Google and its partners use cookies (including the DoubleClick cookie) to serve ads based on your visits to this and other
        websites. You can opt out of personalised advertising by visiting{" "}
        <a className="font-semibold text-fuchsia-700 hover:underline" href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a> or{" "}
        <a className="font-semibold text-fuchsia-700 hover:underline" href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">aboutads.info</a>. For more details, see{" "}
        <a className="font-semibold text-fuchsia-700 hover:underline" href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">how Google uses data</a>.
      </P>
      <P>Users in the European Economic Area, UK and Switzerland are shown a consent message where required before personalised ads or non-essential cookies are used.</P>
      <H2>4. Third-party services</H2>
      <UL items={["Data provider API – to fetch public Instagram information.", "Google AdSense / Google Analytics – advertising and anonymous traffic statistics.", "Content delivery networks – Instagram’s CDN serves the images and videos you preview and download."]} />
      <H2>5. Children’s privacy</H2>
      <P>This website is not directed to children under 13 and we do not knowingly collect personal information from children.</P>
      <H2>6. Your rights</H2>
      <P>Depending on your location (GDPR, CCPA, etc.) you may have the right to access, correct or delete personal data we hold. Contact us and we will respond promptly.</P>
      <H2>7. Changes</H2>
      <P>We may update this policy from time to time. The “Last updated” date above shows the latest revision.</P>
      <H2>8. Contact</H2>
      <P>Questions about this policy? Email <a className="font-semibold text-fuchsia-700 hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</P>
    </Legal>
  );
}

export function TermsPage() {
  return (
    <Legal path="/terms-of-service" title="Terms of Service" description={`The terms and conditions for using ${SITE.name}, a free Instagram media downloader.`}>
      <P>By accessing or using {SITE.name} you agree to these Terms of Service. If you do not agree, please do not use the website.</P>
      <H2>1. Service description</H2>
      <P>{SITE.name} lets you preview and download publicly available Instagram content for personal, non-commercial use.</P>
      <H2>2. Acceptable use</H2>
      <UL items={["Only download content you own or have explicit permission to use.", "Do not use the service to infringe copyright, harass, stalk or violate anyone’s privacy.", "Do not attempt to bypass private-account restrictions or abuse the service with automated requests.", "Do not re-upload or sell downloaded content as your own."]} />
      <H2>3. Intellectual property</H2>
      <P>All media remains the property of its original creators. {SITE.name} claims no ownership of any content accessed through the tool.</P>
      <H2>4. No affiliation</H2>
      <P>We are not affiliated with Instagram or Meta Platforms, Inc. “Instagram” is a trademark of Meta Platforms, Inc.</P>
      <H2>5. Disclaimer of warranties</H2>
      <P>The service is provided “as is” without warranties of any kind. We do not guarantee uninterrupted availability or that every item can be downloaded.</P>
      <H2>6. Limitation of liability</H2>
      <P>To the fullest extent permitted by law, {SITE.name} is not liable for any damages arising from your use of the service or downloaded content.</P>
      <H2>7. Changes & termination</H2>
      <P>We may modify the service or these terms at any time and may restrict access to users who violate these terms.</P>
      <H2>8. Contact</H2>
      <P>Questions? Email <a className="font-semibold text-fuchsia-700 hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</P>
    </Legal>
  );
}

export function DisclaimerPage() {
  return (
    <Legal path="/disclaimer" title="Disclaimer" description={`Legal disclaimer for ${SITE.name}: no affiliation with Instagram, copyright guidance and limitations of the service.`}>
      <P>The information and tools on {SITE.name} are provided for general purposes only.</P>
      <H2>Not affiliated with Instagram</H2>
      <P>{SITE.name} is an independent website. It is not affiliated with, endorsed by, or connected to Instagram, Facebook, or Meta Platforms, Inc.</P>
      <H2>Copyright</H2>
      <P>
        Content on Instagram is protected by copyright and belongs to its creators. You are responsible for how you use downloaded media. Downloading for private,
        offline viewing is usually acceptable; republishing without permission may infringe copyright law.
      </P>
      <H2>Public content only</H2>
      <P>The tool works with publicly accessible content. It does not and cannot access private accounts.</P>
      <H2>Accuracy & availability</H2>
      <P>We make no guarantee about the accuracy, completeness or availability of data returned by the service. Instagram may change at any time, which can temporarily affect functionality.</P>
      <H2>External links</H2>
      <P>Links to third-party websites are provided for convenience; we are not responsible for their content or policies.</P>
    </Legal>
  );
}

export function DmcaPage() {
  return (
    <Legal path="/dmca" title="DMCA / Copyright" description={`How to report copyright infringement to ${SITE.name} under the Digital Millennium Copyright Act (DMCA).`}>
      <P>
        {SITE.name} respects intellectual property rights. We do not host any media on our servers – files are served by Instagram’s own infrastructure. If you
        believe your copyrighted work is being used in a way that constitutes infringement, you may notify us.
      </P>
      <H2>How to submit a notice</H2>
      <P>Send an email to <a className="font-semibold text-fuchsia-700 hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> with the subject “DMCA Notice” and include:</P>
      <UL items={["Your full name and contact information.", "A description of the copyrighted work you claim is infringed.", "The exact URL(s) of the material you want addressed.", "A statement that you have a good-faith belief that the use is not authorised by the owner, its agent or the law.", "A statement, under penalty of perjury, that the information is accurate and that you are the owner or authorised to act for the owner.", "Your physical or electronic signature."]} />
      <H2>Removal at the source</H2>
      <P>Since the original content is hosted by Instagram, the most effective way to remove it is to report it directly to Instagram via their Help Center. Once removed there, it can no longer be downloaded with our tool.</P>
    </Legal>
  );
}
