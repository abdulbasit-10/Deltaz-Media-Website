import { Link } from "react-router-dom";

import heroWaves from "../../assets/content-hero-waves.svg";
import heroDot from "../../assets/content-hero-dot.svg";
import arrowIcon from "../../assets/meteor-icons_arrow-up-right (white).png";

function SubpageHero({
  breadcrumb,
  eyebrow,
  heading,
  highlightedText,
  paragraphs,
  ctaText,
  ctaTo = "/contact",
  image,
  secondaryImage,
  visualVariant = "single",
  imageAlt,
  visualLabel,
  visualLabelSecondary,
  visualStatus,
  headingId = "subpage-hero-heading",
}) {
  return (
    <section
      aria-labelledby={headingId}
      className="relative isolate overflow-hidden bg-[#032c31] px-5 pb-14 pt-28 text-white sm:px-8 lg:px-[clamp(32px,5.56vw,80px)] lg:pb-[clamp(80px,7.78vw,112px)] lg:pt-[clamp(80px,7.78vw,112px)]"
    >
      <img
        src={heroWaves}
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
          <img key={index} src={heroDot} alt="" className="block" />
        ))}
      </div>

      <div className="absolute left-5 top-5 z-10 whitespace-nowrap rounded-[40px] bg-[#0ea4af] px-[10px] py-[9px] text-center font-['Inter'] text-[12px] leading-5 text-[#f5fafa] sm:left-8 sm:px-[14px] lg:left-[clamp(32px,5.56vw,80px)] lg:top-[clamp(32px,2.78vw,40px)] lg:w-auto lg:px-[14px]">
        {breadcrumb}
      </div>

      <div className="relative mx-auto w-full max-w-[1280px]">
        <div className="relative flex flex-col lg:min-h-[min(463px,32.15vw)] lg:flex-row">
          <div className="relative z-10 flex w-full flex-col items-start gap-8 lg:w-[min(689px,56%)] lg:gap-[clamp(30px,3.19vw,46px)]">
            <div className="flex w-full flex-col items-start gap-[18px]">
              <div className="flex w-full flex-col items-start gap-2">
                <p className="font-['Plus_Jakarta_Sans'] text-[14px] font-extrabold leading-[26px] tracking-[0.3px] text-[#00c9a7] sm:text-[16px] lg:text-[clamp(14px,1.25vw,18px)]">
                  {eyebrow}
                </p>

                <h1
                  id={headingId}
                  className="max-w-[672px] font-['Plus_Jakarta_Sans'] text-[34px] font-extrabold leading-[1.14] tracking-[-1px] text-white sm:text-[42px] lg:text-[clamp(34px,3.333vw,48px)] lg:leading-[clamp(41px,3.82vw,55px)] lg:tracking-[-1.5px]"
                >
                  {heading}
                  {highlightedText && (
                    <>
                      <br />
                      <span className="text-[#0ea4af]">{highlightedText}</span>
                    </>
                  )}
                </h1>
              </div>

              <div className="flex max-w-[689px] flex-col gap-[14px] font-['Plus_Jakarta_Sans'] text-[14px] leading-[1.56] text-[#d1d5db] sm:text-[15px] lg:gap-[clamp(11px,0.97vw,14px)] lg:text-[clamp(12px,1.111vw,16px)] lg:leading-[clamp(19px,1.736vw,25px)]">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <Link
              to={ctaTo}
              className="group inline-flex min-h-[52px] items-center justify-center gap-[6px] rounded-full border-2 border-[#0ea4af] bg-[#0ea4af] px-5 py-[13px] font-['Inter'] text-[14px] font-bold text-white shadow-[0_8px_9px_rgba(34,179,186,0.13)] transition-colors hover:bg-[#10899a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[15px] lg:min-h-[clamp(42px,3.61vw,52px)] lg:px-[clamp(16px,1.39vw,20px)] lg:py-[clamp(10px,0.9vw,13px)] lg:text-[clamp(13px,1.111vw,16px)]"
            >
              <span>{ctaText}</span>
              <img src={arrowIcon} alt="" aria-hidden="true" width="24" height="24" className="h-5 w-5 shrink-0 object-contain brightness-0 invert" />
            </Link>
          </div>

          <div
            aria-label={imageAlt}
            role="img"
            className="relative mt-10 h-[280px] w-full shrink-0 sm:mx-auto sm:mt-12 sm:h-[360px] sm:max-w-[430px] lg:absolute lg:right-[3.75%] lg:top-0 lg:mt-0 lg:h-[min(463px,32.15vw)] lg:w-[38.2%] lg:max-w-none"
          >
            {visualVariant === "search" ? (
              <>
                <div className="absolute left-[5%] top-[68px] h-[190px] w-[190px] overflow-hidden rounded-full border-[10px] border-[#d7eef0] bg-[#0b3f48] shadow-[0_14px_30px_rgba(0,0,0,0.20)] sm:left-[10%] sm:top-[56px] sm:h-[245px] sm:w-[245px] lg:left-[8%] lg:top-[38px] lg:h-[310px] lg:w-[310px] lg:border-[14px]">
                  <img src={image} alt="" aria-hidden="true" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-black/15" />
                </div>
                <div className="absolute left-[38%] top-[56px] h-[34px] w-[150px] origin-bottom-left rotate-45 rounded-full bg-[#d7eef0] sm:left-[42%] sm:top-[74px] sm:h-[42px] sm:w-[190px] lg:left-[48%] lg:top-[270px] lg:h-[38px] lg:w-[155px]" />
                {(visualLabel || visualLabelSecondary) && (
                  <div className="absolute bottom-[6px] left-[0] z-10 flex h-[76px] w-[108px] flex-col justify-center rounded-[12px] bg-white px-5 font-['Plus_Jakarta_Sans'] shadow-[0_14px_15px_rgba(0,0,0,0.30)] sm:bottom-[0] lg:bottom-[24px] lg:left-[-18%]">
                    {visualLabel && <span className="text-[18px] font-black leading-[1.1] text-[#2b7f88] sm:text-[22px] lg:text-[26px]">{visualLabel}</span>}
                    {visualLabelSecondary && <span className="text-[16px] font-extrabold leading-[1.1] text-[#0f1d21] sm:text-[18px] lg:text-[21px]">{visualLabelSecondary}</span>}
                  </div>
                )}
                {secondaryImage && (
                  <div className="absolute right-[0] top-[0] z-10 flex h-[68px] w-[150px] items-center justify-center rounded-[14px] bg-white px-4 shadow-[0_14px_15px_rgba(0,0,0,0.30)] sm:h-[78px] sm:w-[170px] lg:right-[-8%] lg:top-[0]">
                    <img src={secondaryImage} alt="" aria-hidden="true" className="h-[46px] w-[118px] object-contain sm:h-[52px] sm:w-[138px]" />
                  </div>
                )}
              </>
            ) : visualVariant === "dual" ? (
              <>
                <div className="absolute left-[5%] top-[68px] h-[190px] w-[138px] overflow-hidden rounded-[24px] border-[5px] border-[#d7eef0] bg-[#0b3f48] shadow-[0_14px_30px_rgba(0,0,0,0.20)] sm:left-[8%] sm:top-[82px] sm:h-[245px] sm:w-[178px] lg:left-[9%] lg:top-[48px] lg:h-[302px] lg:w-[188px] lg:rounded-[34px]">
                  <img src={image} alt="" aria-hidden="true" className="h-full w-full object-cover" />
                </div>
                <div className="absolute right-[2%] top-[18px] h-[210px] w-[138px] overflow-hidden rounded-[24px] border-[5px] border-[#d7eef0] bg-[#0b3f48] shadow-[0_14px_30px_rgba(0,0,0,0.20)] sm:right-[4%] sm:top-[35px] sm:h-[260px] sm:w-[178px] lg:right-[1%] lg:top-[8px] lg:h-[318px] lg:w-[188px] lg:rounded-[34px]">
                  <img src={secondaryImage} alt="" aria-hidden="true" className="h-full w-full object-cover" />
                </div>
                {(visualLabel || visualLabelSecondary) && (
                  <div className="absolute bottom-[8px] left-[0] z-10 flex h-[76px] w-[176px] flex-col justify-center rounded-[12px] bg-white px-5 font-['Plus_Jakarta_Sans'] shadow-[0_14px_15px_rgba(0,0,0,0.30)] sm:bottom-[0] lg:bottom-[18px] lg:left-[-18%]">
                    {visualLabel && <span className="text-[18px] font-black leading-[1.1] text-[#2b7f88] sm:text-[22px] lg:text-[26px]">{visualLabel}</span>}
                    {visualLabelSecondary && <span className="text-[16px] font-extrabold leading-[1.1] text-[#0f1d21] sm:text-[18px] lg:text-[21px]">{visualLabelSecondary}</span>}
                  </div>
                )}
                <span className="absolute bottom-[46px] left-[48%] z-20 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-white text-[26px] text-[#1c6f79] shadow-[0_14px_15px_rgba(0,0,0,0.30)] sm:bottom-[58px] lg:bottom-[38px] lg:left-[48%]" aria-hidden="true">
                  ♥
                </span>
              </>
            ) : (
              <>
            <div className="absolute left-0 top-0 h-[280px] w-[191px] overflow-hidden rounded-b-[16px] rounded-t-[96px] border border-[#398f99] bg-[linear-gradient(150deg,#3b97a0_0%,#14606a_55%,#0b3f48_100%)] sm:left-[30px] sm:h-[360px] sm:w-[245px] sm:rounded-t-[125px] lg:left-0 lg:top-[-0.86%] lg:h-[95.03%] lg:w-[61.35%] lg:rounded-b-[24px] lg:rounded-t-[150px]">
              <img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            {(visualLabel || visualLabelSecondary) && (
              <div className="absolute left-[183px] top-[26px] z-10 flex min-h-[58px] w-[166px] flex-col justify-center rounded-[10px] bg-white px-4 py-2 font-['Plus_Jakarta_Sans'] shadow-[0_14px_15px_rgba(0,0,0,0.3)] sm:left-[246px] sm:top-[42px] sm:min-h-[66px] sm:w-[190px] lg:left-[55.42%] lg:top-[9.72%] lg:h-[16.35%] lg:min-h-0 lg:w-[42.17%] lg:px-5">
                {visualLabel && <span className="text-[18px] font-black leading-[1.1] text-[#2b7f88] sm:text-[22px] lg:text-[26px]">{visualLabel}</span>}
                {visualLabelSecondary && <span className="text-[16px] font-extrabold leading-[1.1] text-[#0f1d21] sm:text-[18px] lg:text-[21px]">{visualLabelSecondary}</span>}
              </div>
            )}

            {visualStatus && (
              <span className="absolute left-[100px] top-[205px] z-20 flex h-10 items-center gap-2 rounded-full border border-[#29cdd380] bg-[#012a30eb] px-[18px] text-[14px] font-bold shadow-[0_14px_30px_rgba(0,0,0,0.30)] sm:left-[150px] sm:top-[270px] lg:left-[2%] lg:top-[77%]">
                <span className="h-[10px] w-[10px] rounded-full bg-[#ff6b6b]" />
                {visualStatus}
              </span>
            )}

              <span className="absolute left-[-18px] top-[174px] h-[12px] w-[12px] rounded-full bg-[#29cdd3] opacity-55 sm:left-0 sm:top-[245px] sm:h-[16px] sm:w-[16px] lg:left-[-3.68%] lg:top-[31.1%] lg:h-[18px] lg:w-[18px]" />
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SubpageHero;
