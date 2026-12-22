import { Link } from "react-router-dom";

import contentShape from "../../assets/content-hero-shape.jpg";
import contentCircle from "../../assets/content-hero-circle.jpg";
import contentArrow from "../../assets/content-hero-arrow.svg";
import contentWaves from "../../assets/content-hero-waves.svg";
import contentDot from "../../assets/content-hero-dot.svg";

function ContentHero() {
  return (
    <section
      aria-labelledby="content-hero-heading"
      className="relative isolate overflow-hidden bg-[#032c31] px-5 pb-14 pt-28 text-white sm:px-8 lg:px-[clamp(32px,5.56vw,80px)] lg:pb-[clamp(80px,7.78vw,112px)] lg:pt-[clamp(80px,7.78vw,112px)]"
    >
      <img
        src={contentWaves}
        alt=""
        aria-hidden="true"
        width="1814"
        height="1009"
        className="pointer-events-none absolute left-[-436px] top-[-430px] -z-10 max-w-none opacity-60"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-5 -z-10 grid grid-cols-6 gap-x-[14px] gap-y-[12px] opacity-45 sm:left-8 lg:left-[clamp(32px,5.56vw,80px)] lg:top-[clamp(32px,3.125vw,45px)]"
      >
        {Array.from({ length: 30 }, (_, index) => (
          <img
            key={index}
            src={contentDot}
            alt=""
            className="block"
          />
        ))}
      </div>

      <div className="absolute left-5 top-5 z-10 rounded-[40px] bg-[#0ea4af] px-[10px] py-[9px] text-center font-['Inter'] text-[12px] leading-5 text-[#f5fafa] sm:left-8 sm:px-[14px] lg:left-[clamp(32px,5.56vw,80px)] lg:top-[clamp(32px,2.78vw,40px)] lg:w-[clamp(220px,20.07vw,289px)] lg:px-[10px]">
        Our Services / Content Marketing
      </div>

      <div className="relative mx-auto w-full max-w-[1280px]">
        <div className="relative flex flex-col lg:min-h-[min(463px,32.15vw)] lg:flex-row">
          <div className="relative z-10 flex w-full flex-col items-start gap-8 lg:w-[min(689px,56%)] lg:gap-[clamp(30px,3.19vw,46px)]">
            <div className="flex w-full flex-col items-start gap-[18px]">
              <div className="flex w-full flex-col items-start gap-2">
                <p className="font-['Plus_Jakarta_Sans'] text-[14px] font-extrabold leading-[26px] tracking-[0.3px] text-[#00c9a7] sm:text-[16px] lg:text-[clamp(14px,1.25vw,18px)]">
                  Content marketing Services in DUBAI
                </p>

                <h1
                  id="content-hero-heading"
                  className="max-w-[672px] font-['Plus_Jakarta_Sans'] text-[34px] font-extrabold leading-[1.14] tracking-[-1px] text-white sm:text-[42px] lg:text-[clamp(34px,3.333vw,48px)] lg:leading-[clamp(41px,3.82vw,55px)] lg:tracking-[-1.5px]"
                >
                  Content That Supports
                  <br />
                  Your <span className="text-[#0ea4af]">Business Goals.</span>
                </h1>
              </div>

              <div className="flex max-w-[689px] flex-col gap-[14px] font-['Plus_Jakarta_Sans'] text-[14px] leading-[1.56] text-[#d1d5db] sm:text-[15px] lg:gap-[clamp(11px,0.97vw,14px)] lg:text-[clamp(12px,1.111vw,16px)] lg:leading-[clamp(19px,1.736vw,25px)]">
                <p className="max-w-[651px]">
                  Content marketing plays an important role in how customers
                  discover, understand, and evaluate a business. A clear content
                  strategy helps businesses communicate their expertise, improve
                  search visibility, and support customer decisions.
                </p>
                <p>
                  At <strong className="font-bold text-white">Deltaz Media</strong>,
                  we provide content marketing services in Dubai and across the
                  UAE, combining research, strategy, and copywriting to create
                  relevant content for websites, search engines, social
                  platforms, and marketing campaigns.
                </p>
              </div>
            </div>

            <Link
              to="/contact"
              className="group inline-flex min-h-[52px] items-center justify-center gap-[6px] rounded-full border-2 border-[#0ea4af] bg-[#0ea4af] px-5 py-[13px] font-['Inter'] text-[14px] font-bold text-white shadow-[0_8px_9px_rgba(34,179,186,0.13)] transition-colors hover:bg-[#10899a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[15px] lg:min-h-[clamp(42px,3.61vw,52px)] lg:gap-[clamp(5px,0.417vw,6px)] lg:px-[clamp(16px,1.39vw,20px)] lg:py-[clamp(10px,0.9vw,13px)] lg:text-[clamp(13px,1.111vw,16px)]"
            >
              <span>Discuss Your Content requirements</span>
              <img
                src={contentArrow}
                alt=""
                aria-hidden="true"
                width="24"
                height="24"
                className="shrink-0"
              />
            </Link>
          </div>

          <div
            aria-label="Content marketing planning imagery"
            role="img"
            className="relative mt-10 h-[280px] w-full shrink-0 sm:mx-auto sm:mt-12 sm:h-[360px] sm:max-w-[430px] lg:absolute lg:right-[3.75%] lg:top-0 lg:mt-0 lg:h-[min(463px,32.15vw)] lg:w-[38.2%] lg:max-w-none"
          >
            <div className="absolute left-0 top-0 h-[280px] w-[191px] overflow-hidden rounded-b-[16px] rounded-t-[96px] border border-[#398f99] bg-[linear-gradient(150deg,#3b97a0_0%,#14606a_55%,#0b3f48_100%)] sm:left-[30px] sm:h-[360px] sm:w-[245px] sm:rounded-t-[125px] lg:left-0 lg:top-[-0.86%] lg:h-[95.03%] lg:w-[61.35%] lg:rounded-b-[clamp(19px,1.67vw,24px)] lg:rounded-t-[clamp(110px,10.42vw,150px)]">
              <img
                src={contentShape}
                alt=""
                aria-hidden="true"
                className="absolute left-[-93.11%] top-[0.05%] h-full w-[219.88%] max-w-none object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            <div className="absolute left-[164px] top-[108px] h-[148px] w-[148px] overflow-hidden rounded-full border-[6px] border-[#0b3a43] sm:left-[224px] sm:top-[155px] sm:h-[190px] sm:w-[190px] lg:left-[52.97%] lg:top-[50.97%] lg:aspect-square lg:h-auto lg:w-[47.04%] lg:border-[clamp(6px,0.56vw,8px)]">
              <img
                src={contentCircle}
                alt=""
                aria-hidden="true"
                className="absolute left-[-0.19%] top-[-74.45%] h-[177.78%] w-full max-w-none object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            <div className="absolute left-[183px] top-[26px] z-10 flex min-h-[58px] w-[166px] flex-col justify-center rounded-[10px] bg-white px-4 py-2 font-['Plus_Jakarta_Sans'] leading-none shadow-[0_14px_15px_rgba(0,0,0,0.3)] sm:left-[246px] sm:top-[42px] sm:min-h-[66px] sm:w-[190px] lg:left-[55.42%] lg:top-[9.72%] lg:h-[16.35%] lg:min-h-0 lg:w-[42.17%] lg:rounded-[clamp(10px,0.83vw,12px)] lg:px-[clamp(16px,1.39vw,20px)]">
              <span className="text-[18px] font-black leading-[1.1] text-[#2b7f88] sm:text-[22px] lg:text-[clamp(20px,1.81vw,26px)]">
                Content That
              </span>
              <span className="text-[16px] font-extrabold leading-[1.1] text-[#0f1d21] sm:text-[18px] lg:text-[clamp(16px,1.46vw,21px)]">
                Converts
              </span>
            </div>

            <span className="absolute left-[-18px] top-[174px] h-[12px] w-[12px] rounded-full bg-[#29cdd3] opacity-55 sm:left-0 sm:top-[245px] sm:h-[16px] sm:w-[16px] lg:left-[-3.68%] lg:top-[31.1%] lg:h-[clamp(14px,1.25vw,18px)] lg:w-[clamp(14px,1.25vw,18px)]" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentHero;
