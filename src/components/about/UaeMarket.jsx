import uaeMarketImage from "../../assets/uae-market-figma-1.jpeg";
import uaeMarketOrb from "../../assets/uae-market-figma-orb.svg";

function UaeMarket() {
  return (
    <section
      aria-labelledby="uae-market-heading"
      className="relative isolate overflow-hidden bg-[#e8f4f5] px-5 py-12 sm:px-8 sm:py-14 lg:px-20 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1280px] items-center rounded-[24px] border border-[#00bfaf33] bg-white px-6 py-8 shadow-[0_7px_15px_rgba(0,0,0,0.25)] sm:px-10 lg:h-[440px] lg:px-[58px] lg:py-[38px]">
        <div className="flex w-full flex-col items-center gap-8 lg:h-[352px] lg:flex-row lg:gap-[18px]">
          <div className="flex min-w-0 flex-1 flex-col items-start gap-[18px]">
            <h2
              id="uae-market-heading"
              className="w-full bg-[linear-gradient(92.6deg,#00c9a7_3.584%,#032c31_30.843%,#00c9a7_57.036%,#032c31_91.186%)] bg-clip-text font-['Plus_Jakarta_Sans'] text-[32px] font-extrabold leading-[1.25] text-transparent sm:text-[38px] lg:text-[44px] lg:leading-[60px]"
            >
              Build Your Presence in the UAE Market
            </h2>

            <div className="flex w-full flex-col gap-[18px] font-['Inter'] text-[15px] leading-[1.75] text-[#5a757c] lg:text-[16px]">
              <p>
                Rooted in the UAE&apos;s dynamic business environment, Deltaz
                Media understands the opportunities and challenges of building
                a competitive digital presence.
              </p>
              <p className="leading-[1.625]">
                We work with startups, SMEs, entrepreneurs, and growing
                businesses that want more than visibility. They want a
                dependable partner who understands where they&apos;re going and
                how to help them get there.
              </p>
            </div>
          </div>

          <div className="relative h-[260px] w-full shrink-0 overflow-hidden rounded-[24px] border-2 border-[#032c3133] sm:h-[320px] lg:h-[352px] lg:w-[min(44%,506px)]">
            <img
              src={uaeMarketImage}
              alt="Dubai skyline beside the waterfront"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[103px] top-[469px] flex h-[222px] w-[222px] items-center justify-center"
      >
        <img src={uaeMarketOrb} alt="" className="rotate-[-40.83deg]" />
      </div>
    </section>
  );
}

export default UaeMarket;
