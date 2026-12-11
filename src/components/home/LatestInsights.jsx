import arrowIcon from "../../assets/insights-arrow.svg";
import trendingIcon from "../../assets/insights-trending.svg";
import chartIcon from "../../assets/insights-chart.svg";
import lightbulbIcon from "../../assets/insights-lightbulb.svg";
import ellipse from "../../assets/insights-ellipse.svg";
import searchIcon from "../../assets/insights-search.svg";

function LatestInsights() {
  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="relative isolate flex min-h-[clamp(298px,29.03vw,418px)] w-full items-center justify-center overflow-hidden bg-[linear-gradient(107.22deg,var(--color-insights-background-start)_1.083%,#000000_47.845%,var(--color-insights-background-end)_99.687%)] px-5 py-14 sm:px-8 sm:py-16 lg:px-20 lg:py-20"
    >
      <img
        src={ellipse}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-172px] z-0 block h-[480px] w-[620px] max-w-none -translate-x-1/2"
      />

      <img
        src={trendingIcon}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] left-[3.2%] z-0 block h-[clamp(48px,5.84vw,84px)] w-[clamp(48px,5.84vw,84px)] -rotate-[13.56deg]"
      />
      <img
        src={chartIcon}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[5.5%] top-[8%] z-0 block h-[clamp(44px,4.78vw,68.7px)] w-[clamp(48px,5vw,72px)] rotate-[10deg]"
      />
      <img
        src={lightbulbIcon}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[12.7%] top-[1%] z-0 block h-[clamp(48px,5.84vw,84px)] w-[clamp(48px,5.84vw,84px)] -rotate-[10deg]"
      />
      <img
        src={searchIcon}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[19%] right-[5.3%] z-0 block h-[clamp(48px,5.84vw,84px)] w-[clamp(48px,5.84vw,84px)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[976px] flex-col items-center justify-center gap-[clamp(24px,2.64vw,38px)] text-center">
        <div className="flex w-full max-w-[950px] flex-col items-center gap-[18px]">
          <h2
            id="insights-heading"
            className="max-w-[898px] font-['Plus_Jakarta_Sans'] text-[clamp(1.75rem,3.06vw,2.75rem)] font-extrabold leading-[1.03] tracking-[-1px] text-white"
          >
            <span className="text-insights-accent">INSIGHTS</span>
            {" FOR BUSINESSES THAT WANT TO MAKE BETTER MARKETING DECISIONS."}
          </h2>

          <p className="max-w-[854px] font-['Plus_Jakarta_Sans'] text-[clamp(0.875rem,1.25vw,1.125rem)] font-medium leading-[1.65] text-white/70">
            Explore practical insights on{" "}
            <strong className="font-semibold text-white">
              SEO, content, paid advertising, lead generation, personal
              branding, and digital growth,
            </strong>{" "}
            designed to help you understand what matters and what to do next.
          </p>
        </div>

        <a
          href="#insights"
          className="inline-flex min-h-[52px] w-[229px] items-center justify-center gap-[10px] rounded-full bg-insights-button px-[25px] py-[14px] font-['Inter'] text-base font-medium leading-normal text-white shadow-[0_0_50px_#1fd1be59] transition-colors hover:bg-[#0a7078] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-insights-accent motion-reduce:transition-none"
        >
          <span>Explore Insights</span>
          <img
            src={arrowIcon}
            alt=""
            aria-hidden="true"
            className="block h-6 w-6 shrink-0"
          />
        </a>
      </div>
    </section>
  );
}

export default LatestInsights;
