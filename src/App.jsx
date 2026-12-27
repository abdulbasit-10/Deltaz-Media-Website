import { lazy, Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";

import Header from "./components/home/Header";
import Footer from "./components/home/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ContentMarketing from "./pages/ContentMarketing";
import SocialMediaMarketing from "./pages/SocialMediaMarketing";
import Branding from "./pages/Branding";
import SEO from "./pages/SEO";
import BeOurNext from "./pages/BeOurNext";
import WhoWeHelp from "./pages/WhoWeHelp";
import Contact from "./pages/Contact";
import LeadGeneration from "./pages/LeadGeneration";
import PerformanceMarketing from "./pages/PerformanceMarketing";
import WebDevelopment from "./pages/WebDevelopment";

function App() {
  const { pathname, hash } = useLocation();
  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
  const pages = {
    "/": Home,
    "/about": About,
    "/services": Services,
    "/services/content-marketing": ContentMarketing,
    "/services/social-media-marketing": SocialMediaMarketing,
    "/services/branding": Branding,
    "/services/seo": SEO,
    "/services/lead-generation": LeadGeneration,
    "/services/performance-marketing": PerformanceMarketing,
    "/services/web-development": WebDevelopment,
    "/be-our-next": BeOurNext,
    "/who-we-help": WhoWeHelp,
    "/contact": Contact,
  };
  const Page = pages[normalizedPathname] || Home;

  return (
    <div
      className="
        min-h-screen overflow-x-hidden
        bg-[#071F22]
        text-[#F5F8F8]
      "
    >
      <Header />

      <main
        className="pt-[69px]"
      >
        <Suspense
          key={normalizedPathname}
          fallback={<div role="status" className="min-h-screen p-8">Loading…</div>}
        >
          <Page />
          <ScrollToSection pathname={pathname} hash={hash} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

function ScrollToSection({ pathname, hash }) {
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash, pathname]);

  return null;
}

export default App;
