import heroBackground from "../../assets/services-hero-figma-background.svg";
import heroImage from "../../assets/services-hero-figma-image.jpg";
import heroImageMask from "../../assets/services-hero-figma-mask.svg";

function ServicesHero() {
  return (
    <section
      aria-labelledby="services-hero-heading"
      className="relative isolate overflow-hidden border-b border-[#00bfaf33] bg-[#032c31] px-5 py-12 text-white sm:px-8 sm:py-16 lg:min-h-[782px] lg:px-20 lg:py-[102px]"
    >
      <img
        src={heroBackground}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-[356px] -top-[282px] -z-10 hidden h-[1009px] w-[1814px] max-w-none lg:block"
      />

      <div className="pointer-events-none absolute left-7 top-6 -z-10 h-[90px] w-[100px] opacity-60 [background-image:radial-gradient(circle,#238792_2px,transparent_3px)] [background-size:15px_14px]" />

      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 lg:grid-cols-[636px_minmax(0,1fr)] lg:gap-[34px]">
        <div className="relative z-10 flex flex-col items-start">
          <div className="flex flex-col gap-[18px]">
            <h1
              id="services-hero-heading"
              className="max-w-[636px] font-['Poppins'] text-[34px] font-bold leading-[1.2] tracking-[-0.025em] sm:text-[42px] lg:text-[48px] lg:leading-[60px]"
            >
              Your Business Doesn&apos;t Need Every Marketing Service.
            </h1>

            <p className="max-w-[636px] font-['Inter'] text-[15px] leading-[1.55] text-[#d1d5db] sm:text-[16px] sm:leading-[25px]">
              We help businesses build the visibility, authority, demand, and
              digital infrastructure they need to move forward, with strategies
              designed around where your business is now and where you want it
              to go next.
            </p>

            <p className="font-['Inter'] text-[16px] leading-[25px] sm:text-[18px]">
              That&apos;s where Deltaz Media comes in.
            </p>
          </div>

          <article className="mt-8 w-full max-w-[516px] rounded-[24px] bg-[linear-gradient(180deg,#068d99_0%,#08363b_100%)] px-7 py-6 sm:mt-10 sm:px-[38px] sm:py-7 lg:mt-[48px] lg:h-[202px]">
            <h2 className="max-w-[360px] font-['Plus_Jakarta_Sans'] text-[23px] font-bold leading-[1.25] sm:text-[28px] sm:leading-[35px]">
              It Needs the Right Ones Working Together.
            </h2>
            <p className="mt-[14px] max-w-[440px] font-['Inter'] text-[14px] leading-[1.45] text-white/70 sm:text-[16px] sm:leading-[23px]">
              Growth happens when the right parts of your marketing work
              towards the same goal.
            </p>
          </article>
        </div>

        <div className="relative mx-auto w-full max-w-[480px] lg:mx-0 lg:ml-auto lg:mt-0">
          <div
            role="img"
            aria-label="A team collaborating around a table"
            className="aspect-[480.661/512.975] w-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${heroImage})`,
              WebkitMaskImage: `url(${heroImageMask})`,
              maskImage: `url(${heroImageMask})`,
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskSize: "100% 100%",
              maskSize: "100% 100%",
            }}
          />

          <div className="absolute right-0 top-[4%] rounded-[10px] bg-white px-5 py-2 text-center font-['Plus_Jakarta_Sans'] shadow-[0_4px_4px_rgba(0,0,0,0.2)] sm:right-[1%] sm:px-6 sm:py-2">
            <p className="text-[20px] font-bold leading-[1.1] text-[#0e7c86] sm:text-[23px]">
              Visit Our
            </p>
            <p className="text-[17px] font-bold leading-[1.1] text-black sm:text-[19px]">
              Services
            </p>
          </div>

          <div className="absolute left-[-2%] top-[61%] rounded-[10px] bg-white px-4 py-2 text-center font-['Plus_Jakarta_Sans'] shadow-[0_4px_4px_rgba(0,0,0,0.2)] sm:left-[-4%] sm:px-5">
            <p className="text-[20px] font-bold leading-[1.1] text-[#0e7c86] sm:text-[23px]">
              Grow Now
            </p>
            <p className="text-[17px] font-bold leading-[1.1] text-black sm:text-[19px]">
              With Us
            </p>
          </div>

          <div className="absolute bottom-[-3%] right-[8%] flex aspect-square w-[82px] flex-col items-center justify-center rounded-full border-2 border-white bg-white/10 font-['Plus_Jakarta_Sans'] text-center font-bold shadow-[0_4px_4px_rgba(0,0,0,0.25)] sm:w-[112px] lg:right-[14%]">
            <span className="text-[24px] leading-[1.1] sm:text-[33px]">
              100%
            </span>
            <span className="mt-1 text-[19px] leading-[1.1] sm:text-[25px]">
              Trust
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesHero;
