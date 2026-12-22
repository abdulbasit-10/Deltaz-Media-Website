import { Link } from "react-router-dom";

import searchIcon from "../../assets/services-authority-search.svg";
import authorityIcon from "../../assets/services-authority-medal.svg";
import arrowIcon from "../../assets/services-authority-arrow.svg";
import arrowLightIcon from "../../assets/services-authority-arrow-light.svg";
import authorityOrb from "../../assets/services-authority-orb.svg";

const seoServices = [
  "SEO Strategy",
  "Technical SEO",
  "On-Page SEO",
  "Content SEO",
  "Organic Traffic Growth",
  "Search Visibility",
  "Local SEO",
];

function ServicesAuthority() {
  return (
    <section
      id="services-authority"
      aria-labelledby="authority-heading"
      className="relative isolate overflow-hidden bg-[#e8f4f5] px-5 py-12 font-['Plus_Jakarta_Sans'] text-[#032527] sm:px-8 sm:py-16 lg:px-20 lg:py-20"
    >
      <img
        src={authorityOrb}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-121px] -z-10 hidden -translate-x-1/2 lg:block"
      />

      <div className="mx-auto flex w-full max-w-[1152px] flex-col items-center gap-10 sm:gap-12 lg:gap-[62px]">
        <header className="flex w-full max-w-[768px] flex-col items-center gap-3 text-center sm:gap-4">
          <h2
            id="authority-heading"
            className="font-['Manrope'] text-[30px] font-extrabold leading-[1.12] tracking-[-0.035em] sm:text-[38px] lg:text-[48px] lg:leading-[48px]"
          >
            Get Found. Build Authority.
          </h2>
          <p className="max-w-[720px] text-[14px] leading-[1.55] text-[#475569] sm:text-[16px] sm:leading-7 lg:text-[18px]">
            Strengthen your digital presence, gain search market share, and turn
            expertise into unshakeable market trust.
          </p>
        </header>

        <div className="flex w-full flex-col gap-7 lg:gap-[30px]">
          <article className="relative w-full overflow-hidden rounded-[24px] border border-[#00bfaf33] bg-[#ebf7f7e6] p-5 shadow-[0_16px_48px_rgba(31,209,190,0.1)] sm:p-7 lg:h-[375px] lg:p-[41px]">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-[5px] bg-[linear-gradient(180deg,#00bfaf_0%,#08e6cf_100%)]"
            />

            <div className="mx-auto flex h-full w-full max-w-[1016px] flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,488fr)_minmax(0,495fr)] lg:items-center lg:gap-8">
            <div className="flex min-w-0 flex-col items-start gap-5 pl-1 lg:gap-6">
              <div className="w-full">
                <ServiceHeading icon={searchIcon} title="Get Found." />
                <p className="mt-4 font-['Plus_Jakarta_Sans'] text-[12px] font-bold uppercase leading-[1.4] tracking-[0.04em] text-[#032c31] sm:text-[14px]">
                  Because your next customer is already looking.
                </p>
                <div className="mt-2 flex flex-col gap-2 font-['Inter'] text-[13px] leading-[1.65] text-[#475569] sm:text-[14px] sm:leading-[22.75px]">
                  <p>
                    People are searching for products, services, solutions, and
                    businesses like yours every day.
                  </p>
                  <p>
                    The question is:{" "}
                    <strong className="font-bold">
                      Will they find you—or your competitor?
                    </strong>
                  </p>
                  <p className="font-['Manrope']">
                    We help businesses strengthen their search visibility and
                    put themselves in front of people with real intent.
                  </p>
                </div>
              </div>

              <ServiceLink href="/services/seo" className="w-full sm:w-[311px]">
                Explore SEO
              </ServiceLink>
            </div>

            <div className="flex min-w-0 flex-col justify-between gap-5 rounded-[12px] border border-[#134e4a1a] bg-white/80 p-5 sm:p-6 lg:min-h-[310px]">
              <div>
                <h3 className="font-['Inter'] text-[17px] font-bold leading-[1.35] tracking-[0.03em] text-[#022325] sm:text-[20px]">
                  SEO &amp; Organic Growth:
                </h3>
                <p className="mt-2 font-['Manrope'] text-[12px] leading-[1.55] text-[#475569] sm:text-[14px] sm:leading-[1.5]">
                  From technical SEO and content strategy to local search
                  visibility, we help improve the parts of your digital
                  presence that make it easier for the right people to discover
                  your business.
                </p>
              </div>

              <div>
                <h4 className="font-['Manrope'] text-[13px] font-bold leading-[22px] text-[#475569] sm:text-[14px]">
                  What we help with:
                </h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {seoServices.map((service) => (
                    <li
                      key={service}
                      className="rounded-[8px] border border-[#134e4a1a] bg-white/80 px-[11px] py-[6px] font-['Inter'] text-[11px] font-semibold leading-4 text-[#334155] sm:px-[13px] sm:text-[12px]"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            </div>
          </article>

          <article className="relative grid w-full gap-6 overflow-hidden rounded-[24px] border border-[#00bfaf33] bg-[#ebf7f7e6] p-5 shadow-[0_16px_48px_rgba(31,209,190,0.1)] sm:p-7 lg:h-[375px] lg:grid-cols-[minmax(0,0.81fr)_minmax(0,1fr)] lg:items-center lg:gap-[10px] lg:p-[41px]">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-[5px] bg-[#00bfaf]"
            />

            <div className="flex min-w-0 flex-col items-start gap-5 pl-1 lg:gap-2">
              <ServiceHeading icon={authorityIcon} title="Build Authority." />
              <p className="font-['Plus_Jakarta_Sans'] text-[12px] font-bold uppercase leading-[1.4] tracking-[0.04em] text-[#032c31] sm:text-[14px]">
                Give people a reason to trust you before they need to buy.
              </p>
              <p className="font-['Plus_Jakarta_Sans'] text-[14px] leading-[1.7] text-[#475569] sm:text-[16px] sm:leading-[1.8]">
                People rarely trust a business simply because it says it&apos;s
                good. We help businesses and their leaders turn expertise into
                visibility and visibility into trust.
              </p>
            </div>

            <div className="grid min-w-0 gap-4 sm:grid-cols-2">
              <AuthorityServiceCard
                title="Content Marketing"
                description="Website copy, SEO blogs, scripts, LinkedIn content & distribution systems designed to attract the right audience."
                href="/services/content-marketing"
                linkLabel="Explore Content Marketing"
                outlined
              />
              <AuthorityServiceCard
                title="Personal Branding & Thought Leadership"
                description="Help CEOs, founders, and industry experts build a stronger market presence through positioning, strategic content, LinkedIn, thought leadership, and personal brand strategy."
                href="/services/branding"
                linkLabel="Build Your Authority"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function ServiceHeading({ icon, title }) {
  return (
    <div className="flex items-center gap-[14px]">
      <span className="flex h-[44px] w-[48px] shrink-0 items-center justify-center rounded-[16px] border border-[#00bfaf4d] bg-[#00bfaf26]">
        <img src={icon} alt="" aria-hidden="true" />
      </span>
      <h3 className="font-['Plus_Jakarta_Sans'] text-[23px] font-extrabold leading-8 text-[#032527] sm:text-[28px]">
        {title}
      </h3>
    </div>
  );
}

function AuthorityServiceCard({
  title,
  description,
  href,
  linkLabel,
  outlined = false,
}) {
  return (
    <div className="flex min-w-0 flex-col items-start justify-between gap-5 rounded-[12px] border border-[#134e4a1a] bg-white/80 p-4 sm:p-5 lg:min-h-[294px] lg:p-[15px] lg:py-[25px]">
      <div>
        <h3 className="font-['Plus_Jakarta_Sans'] text-[17px] font-bold uppercase leading-[1.2] text-[#022325] sm:text-[19px]">
          {title}
        </h3>
        <p className="mt-2 font-['Plus_Jakarta_Sans'] text-[12px] leading-[1.5] text-[#64748b] sm:text-[13px] sm:leading-[1.7]">
          {description}
        </p>
      </div>
      <ServiceLink
        href={href}
        className={
          outlined
            ? "w-full border-[#1fd1be4d] bg-transparent !text-black hover:bg-[#e8f4f5]"
            : "w-full"
        }
        lightArrow={outlined}
      >
        {linkLabel}
      </ServiceLink>
    </div>
  );
}

function ServiceLink({ href, children, className = "", lightArrow = false }) {
  return (
    <Link
      to={href}
      className={`group flex min-h-[48px] items-center justify-center gap-[10px] rounded-[12px] border border-[#022325] bg-[#022325] px-5 py-[14px] font-['Inter'] text-[10px] font-bold uppercase tracking-[0.05em] !text-white transition-colors duration-200 hover:bg-[#07535a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008d98] sm:text-[11px] ${className}`}
    >
      <span>{children}</span>
      <img
        src={lightArrow ? arrowLightIcon : arrowIcon}
        alt=""
        aria-hidden="true"
        className={`transition-transform duration-200 group-hover:translate-x-1 ${lightArrow ? "brightness-0" : ""}`}
      />
    </Link>
  );
}

export default ServicesAuthority;
