import { lazy, Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";

import Header from "./components/home/Header";
import Footer from "./components/home/Footer";

import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const ContentMarketing = lazy(() => import("./pages/ContentMarketing"));
const SocialMediaMarketing = lazy(() => import("./pages/SocialMediaMarketing"));
const Branding = lazy(() => import("./pages/Branding"));
const SEO = lazy(() => import("./pages/SEO"));
const BeOurNext = lazy(() => import("./pages/BeOurNext"));
const WhoWeHelp = lazy(() => import("./pages/WhoWeHelp"));
const Contact = lazy(() => import("./pages/Contact"));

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
