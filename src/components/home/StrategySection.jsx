import calloutLine from "../../assets/strategy-callout-line.svg";

function StrategySection() {
  return (
    <section
      aria-labelledby="strategy-section-heading"
      className="w-full bg-solution-background px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-[clamp(48px,5.56vw,80px)] lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1281px] gap-12 lg:grid-cols-[539fr_545fr] lg:items-start lg:gap-[109px]">
        <div className="flex min-w-0 flex-col items-start gap-7">
          <div className="flex w-full flex-col gap-[18px]">
            <h2
              id="strategy-section-heading"
              className="font-['Plus_Jakarta_Sans'] text-[clamp(1.5rem,2.0vw,1.75rem)] font-bold leading-[40px] tracking-[0.02em] text-[#58e1c0]"
            >
              <span className="block">ONE RIGHT STRATEGY FOR THE RIGHT</span>
              <span className="block">CHANNELS.</span>
            </h2>

            <div className="font-['Plus_Jakarta_Sans'] text-[14px] leading-[20px] text-solution-muted">
              <p>
                Your marketing shouldn&apos;t require you to manage five different people just to get
                one campaign moving.
              </p>
              <p className="mt-5">
                At Deltaz Media, we look at the bigger picture. We bring together the right
                strategy, channels, people, and execution to move your business towards a clear
                goal.
              </p>
            </div>
          </div>

          <div className="flex w-full flex-col gap-[3px]">
            <p className="font-['Inter'] text-[18px] font-bold leading-[35px] text-white">
              Turn disconnected efforts into strategic growth.
            </p>
            <img
              src={calloutLine}
              alt=""
              aria-hidden="true"
              className="h-px w-full max-w-[429px]"
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-col items-start gap-7">
          <h2 className="font-['Inter'] text-[clamp(1.5rem,2.0vw,1.75rem)] font-bold leading-[40px] tracking-[0.01em] text-[#58e1cf]">
            YOU DON&apos;T NEED ANOTHER AGENCY
            <br className="hidden sm:block" /> TO MANAGE.
          </h2>

          <div className="flex flex-col gap-2">
            <p className="font-['Inter'] text-[18px] font-bold leading-[35px] text-white">
              You Need the Right Team Behind Your Growth.
            </p>
            <p className="max-w-[545px] font-['Inter'] text-[14px] leading-[25px] text-solution-muted">
              Our job is to understand where your business is now, where you want to go next, and
              what needs to happen in between.
            </p>
          </div>

          <p className="font-['Inter'] text-[18px] font-semibold leading-[25px] text-white">
            Then we get to work.
          </p>
        </div>
      </div>
    </section>
  );
}

export default StrategySection;
