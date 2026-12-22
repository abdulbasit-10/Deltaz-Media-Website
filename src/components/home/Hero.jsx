import { Link } from "react-router-dom";

import heroBackground from "../../assets/home-hero-background.jpg";
import arrowIcon from "../../assets/home-hero-arrow.svg";
import dot from "../../assets/home-hero-dot.svg";
import topOrb from "../../assets/home-hero-orb-top.svg";
import rightOrb from "../../assets/home-hero-orb-right.svg";
import bottomOrb from "../../assets/home-hero-orb-bottom.svg";

const dotRows = Array.from({ length: 6 }, (_, row) => row);

function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[721px] w-full overflow-hidden bg-[#032c31] text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <img
          src={heroBackground}
          alt=""
          className="absolute inset-0 h-full pt-4 w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(3,44,49,0.96),rgba(3,44,49,0.82)_50%,rgba(3,44,49,0.45))]" />
      </div>

      <img
        src={topOrb}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[10.2%] top-[119px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[72.4%] top-[429px] -z-10 h-[369px] w-[398px]"
      >
        <div className="absolute inset-[-40.65%_-37.69%]">
          <img src={rightOrb} alt="" className="block " />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[80px] top-[calc(50%-261.61px)] -z-10 -translate-y-1/2 opacity-[0.46]"
      >
        <div className="grid grid-cols-6 gap-x-[14px] gap-y-[12px]">
          {dotRows.map((row) =>
            dotRows.map((column) => (
              <img key={`${row}-${column}`} src={dot} alt="" />
            )),
          )}
        </div>
        <div className="absolute left-[-150px] top-[-64px]">
          <img src={bottomOrb} alt="" className="block" />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1030px] flex-col items-center px-5 pt-[clamp(132px,25.4vw,183px)] text-center">
        <div className="flex w-full flex-col items-center gap-[38px]">
          <div className="flex w-full flex-col items-center gap-[18px]">
            <h1
              id="hero-heading"
              className="w-full font-['Plus_Jakarta_Sans'] text-[clamp(2rem,4.52vw,4.0625rem)] font-semibold leading-[1.23] tracking-[-0.02em]"
            >
              <span className="block">
                Your Business Needs{" "}
                <span className="font-extrabold text-[#0ea4af]">More</span> From
              </span>
              <span className="block">Its Marketing Activity</span>
            </h1>

            <p className="max-w-[654px] font-['Inter'] text-[16px] font-normal leading-[27px] tracking-[1px] text-[#d1d5db]">
              Deltaz Media helps ambitious businesses build visibility, earn
              trust, generate demand, and turn digital attention into real
              growth.
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex items-center justify-center gap-[10px] rounded-full bg-[#0e7c86] px-[25px] py-[14px] font-['Plus_Jakarta_Sans'] text-[16px] font-semibold leading-normal text-white transition-colors hover:bg-[#10919c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span>Let’s Build Your Growth Strategy</span>
            <img src={arrowIcon} alt="" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
