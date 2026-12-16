import { useEffect } from "react";
import { Router, useRouter } from "./lib/router";
import { TOOLS } from "./data/content";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ToolPage from "./pages/ToolPage";
import { AboutPage, ContactPage, DisclaimerPage, DmcaPage, FaqPage, HowToUsePage, PrivacyPage, TermsPage } from "./pages/InfoPages";

function Routes() {
  const { path } = useRouter();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [path]);

  const tool = TOOLS.find((t) => t.path === path);
  if (tool) return <ToolPage tool={tool} />;

  switch (path) {
    case "/how-to-use":
      return <HowToUsePage />;
    case "/faq":
      return <FaqPage />;
    case "/about":
      return <AboutPage />;
    case "/contact":
      return <ContactPage />;
    case "/privacy-policy":
      return <PrivacyPage />;
    case "/terms-of-service":
      return <TermsPage />;
    case "/disclaimer":
      return <DisclaimerPage />;
    case "/dmca":
      return <DmcaPage />;
    default:
      return <ToolPage tool={TOOLS[0]} />;
  }
}

export default function App() {
  return (
    <Router>
      <button
        type="button"
        onClick={() => document.getElementById("main")?.scrollIntoView()}
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </button>
      <Header />
      <main id="main" className="min-h-[70vh]">
        <Routes />
      </main>
      <Footer />
    </Router>
  );
}
