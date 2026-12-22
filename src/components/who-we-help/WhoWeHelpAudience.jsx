import { Link } from "react-router-dom";

import startupIcon from "../../assets/Startup.png";
import smeIcon from "../../assets/Growth.png";
import foundersIcon from "../../assets/ceos.png";
import internationalIcon from "../../assets/International.png";
import agenciesIcon from "../../assets/agencies.png";

const audiences = [
  {
    name: "International Businesses",
    title: "Establish Your Digital Presence in the UAE.",
    description:
      "Entering a new market takes more than translating your message. Build visibility and trust with digital marketing shaped around the UAE audience, market, and customer expectations.",
    linkText: "Explore: SEO Services | Content Marketing",
    href: "/services/seo",
    icon: internationalIcon,
    category: "International",
    subtitle: "UAE Expansion",
    number: "01",
  },
  {
    name: "CEOs & Founders",
    title: "Build a Professional Presence That Reflects Your Expertise.",
    description:
      "Turn your experience and ideas into a clear personal brand. We help founders and leaders strengthen their LinkedIn presence, share useful perspectives, and build authority.",
    linkText: "Explore: Personal Branding",
    href: "/services/branding",
    icon: foundersIcon,
    category: "CEOs & Founders",
    subtitle: "Personal Brand",
    number: "02",
  },
  {
    name: "Startups",
    title: "Build Your Presence From the Start.",
    description:
      "Create the foundations for sustainable growth with a clear digital presence, a strong website, targeted content, SEO, and paid campaigns built around your goals.",
    linkText: "Explore: Web & App Development | Performance Marketing",
    href: "/services",
    icon: startupIcon,
    category: "Startups",
    subtitle: "Build Visibility",
    number: "03",
  },
  {
    name: "Small & Medium-Sized Businesses",
    title: "Strengthen Your Marketing Performance.",
    description:
      "Connect SEO, social media, content, lead generation, and acquisition into a more effective marketing system that helps your business compete and grow.",
    linkText: "Explore: SEO Services | Lead Generation",
    href: "/services/seo",
    icon: smeIcon,
    category: "SMEs",
    subtitle: "Scale Growth",
    number: "04",
  },
  {
    name: "Agencies & White-Label Partners",
    title: "Extend Your Team’s Capabilities.",
    description:
      "Bring in dependable delivery support across SEO, content, social media, paid advertising, and web development—while keeping your client relationships front and center.",
    linkText: "Discuss a Partnership",
    href: "/contact",
    icon: agenciesIcon,
    category: "Agencies",
    subtitle: "White-Label",
    number: "05",
  },
];

const audienceShortcuts = [
  { label: "Startups", subtitle: "Build Visibility", icon: startupIcon, number: "03" },
  { label: "SMEs", subtitle: "Scale Growth", icon: smeIcon, number: "04" },
  { label: "CEOs & Founders", subtitle: "Personal Brand", icon: foundersIcon, number: "02" },
  { label: "International", subtitle: "UAE Expansion", icon: internationalIcon, number: "01" },
  { label: "Agencies", subtitle: "White-Label", icon: agenciesIcon, number: "05" },
];

function WhoWeHelpAudience() {
  return (
    <>
      <section
        aria-label="Audience navigation"
        className="flex min-h-[185px] flex-col justify-center border-b border-[#d9e7e8] bg-white px-5 py-6 font-['Manrope'] sm:px-8 sm:py-7 lg:justify-start lg:px-10 lg:pb-[34px] lg:pt-[39px]"
      >
        <div className="mx-auto w-full max-w-[1265px]">
          <h2 className="mb-6 text-center font-['Plus_Jakarta_Sans'] text-[20px] font-bold uppercase leading-[18px] tracking-[0.04em] text-[#0e7c86] lg:mb-0">
            Fast-Track to Your Business
          </h2>
          <div
            aria-label="Jump to an audience"
            className="grid grid-cols-2 gap-3 border-2 p-4  sm:grid-cols-3 lg:mt-[18px] lg:grid-cols-5 lg:gap-[10px]"
          >
            {audienceShortcuts.map((audience) => (
              <a
                key={audience.number}
                href={`#audience-${audience.number}`}
                className="group gap-2 flex min-h-[76px] flex-col items-center py-4  rounded-[9px] border border-[#0C7376] bg-[#063D40] px-2 py-2 text-center transition-colors hover:bg-[#075052] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00c9a7] lg:min-h-[76px]"
              >
                <img
                    src={audience.icon}
                    alt=""
                    aria-hidden="true"
                    className="mb-1 h-[24px] w-[24px] object-contain"
                    style={{ filter: "brightness(0) invert(1)" }}
                  />
                <span className="font-['Plus_Jakarta_Sans'] text-[14px] font-bold leading-[14px] text-[#0EA4AF]">
                  {audience.label}
                </span>
                <span className="mt-[2px] font-['Plus_Jakarta_Sans'] text-[12px] leading-[11px] text-[#94A3B8]">
                  {audience.subtitle}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="How we help different businesses"
        className="relative isolate overflow-hidden bg-[#032c31] px-5 py-14 font-['Plus_Jakarta_Sans'] text-white sm:px-8 sm:py-16 lg:px-10 lg:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(ellipse_at_50%_0%,transparent_0%,transparent_58%,#0ea4af_58.2%,transparent_58.6%),radial-gradient(ellipse_at_50%_0%,transparent_0%,transparent_68%,#0ea4af_68.2%,transparent_68.6%),radial-gradient(ellipse_at_50%_0%,transparent_0%,transparent_78%,#0ea4af_78.2%,transparent_78.6%)]"
        />
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6">
          {audiences.map((audience, index) => (
            <article
              key={audience.number}
              id={`audience-${audience.number}`}
              className={`flex h-full flex-col rounded-lg border-2 !border-[#145158] !bg-[#04363C] p-5 shadow-[0_16px_34px_rgba(0,0,0,0.16)] sm:p-6 lg:p-7 ${
                index === audiences.length - 1
                  ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-10px)] lg:w-[calc(50%-12px)]"
                  : ""
              }`}
            >
              <div className="flex items-start flex-col gap-4">
               <div className="flex items-center justify-between w-full gap-4">
                 <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl   bg-[#075052]">
                  <img
                    src={audience.icon}
                    alt=""
                    aria-hidden="true"
                    className="h-6 w-6 object-contain brightness-0 invert"
                  />
                </span>
                 <p className="mb-1 font-['Inter'] text-[24px]  font-bold tracking-[0.08em] text-[#00c9a7]">
                    {audience.number}
                  </p>
               </div>
                <div className="min-w-0 ">
                 
                  <h2 className="font-['Plus_Jakarta_Sans'] text-[18px] font-bold leading-[1.25] text-[#FFFFFF] sm:text-[28px]">
                    {audience.category}
                  </h2>
                </div>
              </div>

              <h3 className="mt-5 font-['Plus_Jakarta_Sans'] text-[#00C9A7] text-[20px] font-bold leading-[1.3] sm:text-[20px]">
                {audience.title}
              </h3>
              <p className="mt-4 flex-1 text-[13px] leading-[1.65] text-[#D1D5DB] sm:text-[15px]">
                {audience.description}
              </p>
              <Link
                to={audience.href}
                className="mt-5 inline-flex min-h-11 items-center justify-between gap-3 self-start rounded-xl w-full  bg-[#FFFFFF0D] px-4 py-2.5 font-['Inter'] text-[14px]  text-white transition-colors hover:border-[#00c9a7] hover:bg-[#075052] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00c9a7]"
              >
                <span>{audience.linkText}</span>
                <span aria-hidden="true" className="shrink-0 text-[#00c9a7]">
                 <svg width="11" height="9" viewBox="0 0 11 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.2891 5.03906C10.4297 4.88281 10.5 4.70312 10.5 4.5V4.5C10.5 4.29688 10.4297 4.11719 10.2891 3.96094L6.53906 0.210938C6.38281 0.0703125 6.20312 0 6 0C5.79688 0 5.61719 0.0703125 5.46094 0.210938C5.32031 0.367188 5.25 0.546875 5.25 0.75C5.25 0.953125 5.32031 1.13281 5.46094 1.28906L7.94531 3.75H0.75C0.53125 3.75 0.351562 3.82031 0.210938 3.96094C0.0703125 4.10156 0 4.28125 0 4.5C0 4.71875 0.0703125 4.89844 0.210938 5.03906C0.351562 5.17969 0.53125 5.25 0.75 5.25H7.94531L5.46094 7.71094C5.32031 7.86719 5.25 8.04688 5.25 8.25C5.25 8.45312 5.32031 8.63281 5.46094 8.78906C5.61719 8.92969 5.79688 9 6 9C6.20312 9 6.38281 8.92969 6.53906 8.78906L10.2891 5.03906V5.03906V5.03906" fill="white"/>
                </svg>

                </span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default WhoWeHelpAudience;
