import { useEffect } from "react";
import { Footer } from "./components/Footer";
import { MobileBar } from "./components/MobileBar";
import { Navbar } from "./components/Navbar";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { TreatmentPage } from "./pages/TreatmentPage";
import { getMeta } from "./seo/meta";
import type { Route } from "./routes";

function Page({ route }: { route: Route }) {
  switch (route.kind) {
    case "home":
      return <HomePage />;
    case "treatment":
      return <TreatmentPage slug={route.slug} />;
    case "privacy":
      return <PrivacyPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App({ route }: { route: Route }) {
  // In production the title is already in the prerendered HTML. This keeps
  // the tab title right under `vite dev`, where there is no prerender step.
  useEffect(() => {
    document.title = getMeta(route).title;
  }, [route]);

  return (
    <div className="min-h-screen overflow-x-clip">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main">
        <Page route={route} />
      </main>
      <Footer />
      <MobileBar />
    </div>
  );
}
