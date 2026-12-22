import heroBlur from "../../assets/who-we-help-hero-blur.svg";
import heroCheck from "../../assets/who-we-help-hero-check.svg";
import heroCheckMuted from "../../assets/who-we-help-hero-check-muted.svg";
import heroDot from "../../assets/who-we-help-hero-dot.svg";
import heroGlow from "../../assets/who-we-help-hero-glow.svg";
import heroMask from "../../assets/who-we-help-hero-mask.svg?no-inline";
import heroOrb from "../../assets/who-we-help-hero-orb.svg";
import heroPhoto from "../../assets/who-we-help-hero-photo.jpg";

const approachFactors = [
  ["Business Goals", heroCheck],
  ["Audience", heroCheck],
  ["Market", heroCheckMuted],
  ["Available resources", heroCheckMuted],
];

const decorationDots = Array.from({ length: 30 });

function WhoWeHelpHero() {
  return (
    <section
      aria-labelledby="who-we-help-hero-heading"
      className="relative isolate overflow-hidden bg-[#032c31] px-[clamp(24px,5.56vw,80px)] py-12 text-white sm:py-16 lg:py-[clamp(78px,7.64vw,110px)]"
    >
      <img
        src={heroGlow}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-[341px] -top-[350px] -z-10 h-[842px] w-[842px] max-w-none"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[clamp(24px,5.56vw,80px)] top-[clamp(28px,3.89vw,56px)] z-0 grid grid-cols-6 gap-x-[14px] gap-y-[12px] opacity-90"
      >
        {decorationDots.map((_, index) => (
          <img
            key={index}
            src={heroDot}
            alt=""
            className="block h-[7.955px] w-[7.955px]"
          />
        ))}
      </div>

      <img
        src={heroBlur}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[clamp(78px,7.64vw,110px)] top-[79%] h-[36.667px] w-[36.667px]"
      />
      <img
        src={heroOrb}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[9.5%] top-[79%] h-5 w-5"
      />

      <div className="relative mx-auto min-h-0 w-full max-w-[1280px] lg:min-h-[clamp(273px,26.74vw,385px)]">
        <div className="relative z-10 flex w-full flex-col justify-center gap-[18px] py-8 sm:py-10 lg:absolute lg:left-0 lg:top-[7.5%] lg:h-[82.6%] lg:w-[51.64%] lg:py-0">
          <div className="flex flex-col items-start gap-2">
            <p className="font-['Plus_Jakarta_Sans'] text-[clamp(13px,1.25vw,18px)] font-extrabold leading-[1.45] tracking-[0.3px] text-[#00c9a7]">
              Who We Help
            </p>
            <h1
              id="who-we-help-hero-heading"
              className="font-['Plus_Jakarta_Sans'] text-[clamp(27px,4.45vw,64px)] font-extrabold leading-[1.1] tracking-[clamp(-1.5px,-0.104vw,-0.5px)]"
            >
              Digital Marketing That
              <span className="block text-[#0ea4af]">Fits Your Business.</span>
            </h1>
          </div>

          <div className="flex max-w-[768px] flex-col gap-[18px] font-['Plus_Jakarta_Sans'] text-[clamp(13px,1.25vw,18px)] leading-[1.5]">
            <p className="text-[#cbd5e1]">
              Every business has different marketing needs.
            </p>
            <p className="max-w-[531px] lg:max-w-[80.2%]">
              At <strong className="font-bold">Deltaz Media</strong>, we work
              with startups, SMEs, CEOs, founders, international businesses,
              and agencies in Dubai and across Pakistan.
            </p>
          </div>
        </div>

        <div className="relative mx-auto mt-3 aspect-[599/399] min-h-[clamp(250px,40vw,400px)] w-full max-w-[599px] sm:mt-5 lg:absolute lg:right-0 lg:top-[0.8%] lg:mt-0 lg:min-h-0 lg:w-[46.8%] lg:max-w-none">
          <div
            className="absolute inset-x-0 top-0 aspect-[599/399] rounded-[12px] border-[8px] border-solid border-[#cedde01a]"
            style={{
              WebkitMaskImage: `url("${heroMask}")`,
              maskImage: `url("${heroMask}")`,
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskSize: "100% 77%",
              maskSize: "100% 77%",
              WebkitMaskPosition: "center 68.1%",
              maskPosition: "center 68.1%",
            }}
          >
            <img
              src={heroPhoto}
              alt="A team collaborating around a table"
              className="absolute inset-0 h-full w-full rounded-[12px] object-cover"
            />
          </div>

          <aside className="absolute left-0 top-[61%] z-20 w-[min(294px,88%)] rounded-[20px] border border-[#4cc3cb59] bg-[#08242af0] px-5 py-4 shadow-[0_24px_50px_rgba(0,0,0,0.4)] lg:left-[-2.3%] lg:top-[52%] lg:w-[49.1%] lg:min-h-[clamp(113px,11.04vw,159px)] lg:px-[clamp(18px,1.74vw,25px)] lg:py-[clamp(13px,1.25vw,18px)]">
            <p className="whitespace-nowrap font-['Plus_Jakarta_Sans'] text-[clamp(9px,0.87vw,12.5px)] font-bold uppercase leading-[normal] tracking-[0.3px] text-[#8be0e6]">
              Our approach is based on your
            </p>
            <ul className="mt-2 flex flex-col gap-2 font-['Plus_Jakarta_Sans'] text-[clamp(10px,0.972vw,14px)] font-bold leading-[normal] lg:mt-[clamp(5.7px,0.556vw,8px)] lg:gap-[clamp(5.7px,0.556vw,8px)]">
              {approachFactors.map(([factor, icon]) => (
                <li key={factor} className="flex items-center gap-2 lg:gap-[clamp(5.7px,0.556vw,8px)]">
                  <img
                    src={icon}
                    alt=""
                    aria-hidden="true"
                    className="block h-[8.75px] w-[12.25px] shrink-0"
                  />
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default WhoWeHelpHero;
