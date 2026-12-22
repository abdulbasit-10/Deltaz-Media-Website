import { Link } from "react-router-dom";

import approachOrb from "../../assets/services-authority-orb.svg";
import approachArrow from "../../assets/services-approach-arrow.svg";
import approachCross from "../../assets/services-approach-cross.svg";
import developmentIcon from "../../assets/services-approach-development.svg";
import approachDivider from "../../assets/services-approach-divider.svg";
import labelLineLeft from "../../assets/services-approach-line-left.svg";
import labelLineRight from "../../assets/services-approach-line-right.svg";

const frictionPoints = [
  "Slow or confusing experience.",
  "Outdated or disconnected messaging.",
  "Opportunities disappear quickly.",
];

function ServicesApproach() {
  return (
    <section
      id="services-approach"
      aria-labelledby="conversion-heading"
      className="relative isolate overflow-hidden bg-[#e8f4f5] px-5 py-12 sm:px-8 sm:py-16 lg:px-20 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[72px] top-0 -z-10 hidden h-[286px] w-[297px] lg:block"
      >
        <img
          src={approachOrb}
          alt=""
          className="absolute -left-[50px] -top-[50px]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-149px] top-[534px] -z-10 hidden h-[286px] w-[297px] lg:block"
      >
        <img
          src={approachOrb}
          alt=""
          className="absolute -left-[50px] -top-[50px]"
        />
      </div>

      <div className="mx-auto flex w-full max-w-[1024px] items-center rounded-[24px] border border-[#00bfaf33] bg-[#ebf7f7e6] px-6 py-7 shadow-[0_25px_48px_-12px_rgba(0,0,0,0.25)] backdrop-blur-[6px] sm:px-10 sm:py-9 lg:h-[497px] lg:px-[65px] lg:py-[39px]">
        <div className="flex w-full flex-col gap-8 lg:h-[415px] lg:flex-row lg:items-center lg:gap-[30px]">
          <div className="flex min-w-0 flex-1 flex-col items-start justify-center gap-5 lg:h-full lg:w-[423px] lg:flex-none lg:gap-6 lg:pt-px">
            <div className="flex flex-col items-start gap-2">
              <p className="flex items-center gap-2 font-['Inter'] text-[13px] font-medium capitalize leading-normal text-[#00666c] sm:text-[15px] lg:text-[16px]">
                <img src={labelLineLeft} alt="" aria-hidden="true" />
                Convert Attention
                <img src={labelLineRight} alt="" aria-hidden="true" />
              </p>
              <h2
                id="conversion-heading"
                className="max-w-[456px] font-['Manrope'] text-[30px] font-extrabold leading-[1.2] tracking-[-0.035em] text-[#032527] sm:text-[38px] lg:w-[456px] lg:text-[44px] lg:leading-[55px] lg:tracking-[-0.9px]"
              >
                Because a Click Is Only the Beginning.
              </h2>
            </div>

            <div className="flex w-full flex-col items-start gap-2 font-['Manrope'] text-[14px] leading-6 text-[#475569] sm:text-[15px] lg:w-[436px] lg:text-[16px]">
              <p>
                You&apos;ve done the hard part; that&apos;s why someone found
                you.
              </p>

              <ul className="flex flex-col gap-2">
                {frictionPoints.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <img
                      src={approachCross}
                      alt=""
                      aria-hidden="true"
                      className="shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="font-semibold">
                We design and develop digital experiences that make the next
                step easier.
              </p>
            </div>

            <Link
              to="/contact"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#022325] px-7 py-3 font-['Outfit'] text-[10px] font-bold uppercase tracking-[0.05em] !text-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] transition-colors duration-200 hover:bg-[#07535a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008d98] sm:px-8 sm:text-[11px] lg:mt-[-8px] lg:px-8 lg:py-4 lg:text-[12px]"
            >
              <span>Explore Web &amp; App Development</span>
              <img
                src={approachArrow}
                alt=""
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <aside
            aria-labelledby="development-heading"
            className="flex min-w-0 flex-col rounded-[24px] border border-[#00bfaf4d] bg-white/90 px-6 py-7 shadow-[0_10px_40px_rgba(0,0,0,0.1)] sm:px-8 sm:py-8 lg:h-full lg:w-[442px] lg:flex-none lg:px-[41px] lg:py-[39px]"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[8px] bg-[#00c9a71a]">
                <img src={developmentIcon} alt="" aria-hidden="true" />
              </span>
              <h3
                id="development-heading"
                className="font-['Plus_Jakarta_Sans'] text-[17px] font-bold leading-6 text-[#022325] sm:text-[19px] lg:text-[20px] lg:leading-5"
              >
                Web &amp; App Development
              </h3>
            </div>

            <img
              src={approachDivider}
              alt=""
              aria-hidden="true"
              className="my-4 h-px max-w-full"
            />

            <p className="font-['Plus_Jakarta_Sans'] text-[16px] leading-[1.7] text-[#475569] sm:text-[18px] lg:text-[20px]">
              Whether you need a{" "}
              <strong className="font-semibold">
                corporate website, e-commerce platform, high-converting landing
                page, web application, mobile app, or UI/UX support
              </strong>
              , we build around the people who will actually use it—and the
              business objective it&apos;s supposed to support.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default ServicesApproach;
