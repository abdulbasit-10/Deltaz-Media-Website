import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import logo from "../../assets/Deltaz Logo.svg";
import arrowIcon from "../../assets/meteor-icons_arrow-up-right (white).png";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Who We Help", href: "/who-we-help" },
  { label: "Be our next guest", href: "/be-our-next" },
  // { label: "Insights", href: "/#insights" },
  { label: "Contact Us", href: "/contact" },
];

const serviceLinks = [
  { label: "Content Marketing", href: "/services/content-marketing" },
  { label: "Personal Branding", href: "/services/branding" },
  { label: "Social Media Marketing", href: "/services/social-media-marketing" },
  { label: "SEO", href: "/services/seo" },
  { label: "Lead Generation", href: "/services/lead-generation" },
  { label: "Performance Marketing", href: "/services/performance-marketing" },
  { label: "Website Development", href: "/services/web-development" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";

  function isActivePage(href) {
    // Section links do not represent separate pages.
    if (href.includes("#")) return false;

    return normalizedPathname === href || (href !== "/" && normalizedPathname.startsWith(`${href}/`));
  }

  function closeMenuOnEscape(event) {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  }

  return (
    <header
      className="
        fixed inset-x-0 top-0 z-50
        h-[100px]
        border-b border-[#24545A]
        bg-[#032C31]
      "
    >
      <div
        className="
          mx-auto flex h-full max-w-[1440px]
          items-center justify-between
          gap-4 px-5
          sm:px-7
        "
      >
        {/* Logo */}
        <Link
          to="/"
          aria-label="Deltaz Media home"
          className="shrink-0"
        >
          <img
            src={logo}
            alt="Deltaz Media"
            className="h-[102px] w-[128px]"
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="
            relative hidden items-center gap-[6px]
            rounded-[10px]
            border border-[#32818A]/60
            bg-[#083439]
            p-[7px]
            shadow-[inset_0_0_10px_rgba(42,164,177,0.50)]
            lg:flex
          "
        >
          {navItems.map((item) => {
            const active = isActivePage(item.href);
            const linkClass = `
              flex min-h-[34px] items-center justify-center
              rounded-[6px]
              px-[10px]
              font-['Inter']
              text-[12px]
              whitespace-nowrap
              transition-colors duration-200
              xl:px-[14px]
              xl:text-[13px]
              ${
                active
                  ? "bg-[#078894] text-white"
                  : "text-[#B0C6C8] hover:bg-[#0B5055] hover:text-white"
              }
            `;

            if (item.href !== "/services") {
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  aria-current={active ? "page" : undefined}
                  className={linkClass}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div key={item.label} className="group relative">
                <Link
                  to={item.href}
                  aria-current={active ? "page" : undefined}
                  aria-haspopup="true"
                  className={`${linkClass} gap-2`}
                >
                  {item.label}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 12 8"
                    className="h-2 w-3 rotate-180 fill-current transition-transform duration-200 group-focus-within:rotate-0 group-hover:rotate-0"
                  >
                    <path d="M1 7l5-5 5 5z" />
                  </svg>
                </Link>

                <div className="invisible absolute -left-36 top-full z-50 w-[273px] pt-2 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="rounded-[16px] bg-white p-3 shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
                    {serviceLinks.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.href}
                          className="flex min-h-12 items-center rounded-[10px] px-4 font-['Plus_Jakarta_Sans'] text-[15px] font-medium text-black transition-colors hover:bg-[#E8F4F4] hover:text-[#087F89] focus-visible:bg-[#E8F4F4] focus-visible:outline-none"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Desktop audit button */}
        <Link
          to="/contact"
          className="
            group hidden min-h-[37px] shrink-0
            items-center justify-center gap-2
            rounded-full
            bg-[#087F89]
            px-[18px]
            font-['Inter'] text-[12px] font-medium text-white
            transition-all duration-200
            hover:-translate-y-px hover:bg-[#006B73]
            lg:inline-flex
          "
        >
          <span>Book Your Free Audit</span>

          <img
            src={arrowIcon}
            alt=""
            aria-hidden="true"
            className="
              h-[14px] w-[14px] object-contain
              transition-transform duration-200
              group-hover:translate-x-[2px]
              group-hover:-translate-y-[2px]
            "
          />
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          onKeyDown={closeMenuOnEscape}
          className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-lg
            border border-[#28575C]
            text-white
            lg:hidden
          "
        >
          <span
            aria-hidden="true"
            className="relative block h-5 w-6"
          >
            <span
              className={`
                absolute left-0 top-0
                h-[2px] w-6 rounded bg-current
                transition-transform duration-200
                ${menuOpen ? "translate-y-[9px] rotate-45" : ""}
              `}
            />

            <span
              className={`
                absolute left-0 top-[9px]
                h-[2px] w-6 rounded bg-current
                transition-opacity duration-200
                ${menuOpen ? "opacity-0" : "opacity-100"}
              `}
            />

            <span
              className={`
                absolute bottom-0 left-0
                h-[2px] w-6 rounded bg-current
                transition-transform duration-200
                ${menuOpen ? "-translate-y-[9px] -rotate-45" : ""}
              `}
            />
          </span>
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          onKeyDown={closeMenuOnEscape}
          className="
            absolute inset-x-4 top-[77px]
            max-h-[calc(100dvh-93px)]
            overflow-y-auto
            rounded-xl
            border border-[#32818A]/60
            bg-[#073438]
            p-3
            shadow-[inset_0_0_10px_rgba(42,164,177,0.25)]
            lg:hidden
          "
        >
          {navItems.map((item) => (
            <div key={item.label}>
              <Link
                to={item.href}
                aria-current={isActivePage(item.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`
                  flex min-h-11 items-center
                  rounded-lg px-4
                  text-sm
                  transition-colors duration-200
                  ${
                    isActivePage(item.href)
                      ? "bg-[#078894] text-white"
                      : "text-[#B0C6C8] hover:bg-[#0B5055] hover:text-white"
                  }
                `}
              >
                {item.label}
              </Link>

              {item.href === "/services" && (
                <ul className="ml-4 mt-1 border-l border-[#32818A]/50 pl-3">
                  {serviceLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex min-h-10 items-center rounded-lg px-3 text-[13px] text-[#B0C6C8] transition-colors hover:bg-[#0B5055] hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="
              group mt-3 flex min-h-11
              items-center justify-center gap-2
              rounded-full
              bg-[#087F89]
              px-4
              text-sm font-medium text-white
              transition-colors duration-200
              hover:bg-[#006B73]
            "
          >
            <span>Book Your Free Audit</span>

            <img
              src={arrowIcon}
              alt=""
              aria-hidden="true"
              className="
                h-[14px] w-[14px] object-contain
                transition-transform duration-200
                group-hover:translate-x-[2px]
                group-hover:-translate-y-[2px]
              "
            />
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;