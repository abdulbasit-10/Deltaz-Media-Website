import { Link } from "react-router-dom";

import arrowIcon from "../../assets/meteor-icons_arrow-up-right (white).png";
import podcastImage from "../../assets/nextHero.jpg";

const storyMoments = [
  "The decision that changed everything.",
  "The risk that almost didn’t work.",
  "The lesson that shaped the way you lead.",
  "The idea that became a company.",
];

const guestTypes = [
  "CEOs",
  "Founders",
  "Startup owners",
  "Entrepreneurs",
  "Industry experts",
];

function MicrophoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-[24px] w-[24px]">
      <rect x="9" y="3" width="6" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.5 11.5a5.5 5.5 0 0 0 11 0M12 17v4m-3 0h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function LightbulbIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-[24px] w-[24px]">
      <path d="M9 18h6m-5 3h4m-5.8-6.1A7 7 0 1 1 15.8 15c-.9.7-1.3 1.5-1.5 2h-4.6c-.2-.5-.6-1.3-1.5-2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BeOurNextHero() {
  return (
    <section
      aria-labelledby="be-our-next-hero-heading"
      className="relative isolate overflow-hidden border-y border-[#08737d] bg-[#032c31] px-5 py-12 font-['Plus_Jakarta_Sans'] text-white sm:px-8 sm:py-14 lg:min-h-[675px] lg:px-20 lg:py-[52px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[clamp(24px,5.56vw,80px)] top-[clamp(28px,4.86vw,70px)] h-[82px] w-[90px] opacity-60 [background-image:radial-gradient(circle,#238792_2px,transparent_3px)] [background-size:16px_15px]"
      />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-[18%] left-[1.2%] h-[15px] w-[15px] rounded-full bg-[#08737D]/75" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-[15%] right-[4.5%] h-[15px] w-[15px] rounded-full bg-[#08737D]/75" />

      <div className="relative mx-auto grid w-full max-w-[1222px] items-center gap-12 lg:grid-cols-[minmax(0,56fr)_minmax(0,44fr)] lg:gap-8">
        <div className="relative z-10 flex flex-col gap-5 lg:gap-[18px]">
          <div>
            <p className="font-['Plus_Jakarta_Sans'] text-[18px] font-bold leading-[1.4] text-[#00c9a7]">
              Be Our Next Guest
            </p>
            <h1
              id="be-our-next-hero-heading"
              className="mt-2 max-w-[660px] font-['Plus_Jakarta_Sans'] text-[clamp(34px,4.2vw,52px)] font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-[clamp(40px,4.2vw,60px)] lg:mt-[5px] lg:text-[64px]"
            >
              Your Business Has
              <span className="block text-[#0ea4af]">a Story.</span>
            </h1>
          </div>

          <p className="max-w-[570px] text-[14px] leading-[1.5] text-[#cbd5e1] sm:text-[16px]">
            <strong className="font-bold text-white">We Want to Hear It.</strong>{" "}
            Behind every successful business is a story most people never hear.
          </p>

          <ol className="grid grid-cols-1 gap-3 min-[520px]:grid-cols-2 lg:mt-[2px] lg:gap-[18px]">
            {storyMoments.map((moment, index) => (
              <li
                key={moment}
                className="flex min-h-[66px] items-center gap-4 rounded-[8px] border border-[#FFFFFF1F] bg-[#153c40] px-4 py-3"
              >
                <span className="shrink-0 font-['Inter'] text-[14px] font-bold text-[#4CC3CB]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[14px] leading-[1.35] text-[#d3dfe1]">
                  {moment}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-1 flex flex-col gap-3 min-[440px]:flex-row">
            <Link
              to="/contact"
              className="group inline-flex h-[50px] items-center justify-center gap-2 rounded-full border border-[#0aa5b3] bg-[#0aa5b3] px-5 font-['Inter'] text-[13px] font-bold text-white shadow-[0_6px_14px_rgba(10,165,179,0.2)] transition-colors hover:border-[#1bc7d2] hover:bg-[#10899a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00c9a7]"
            >
              Click To Be Our Next Guest
              <img
                src={arrowIcon}
                alt=""
                aria-hidden="true"
                className="h-[15px] w-[15px] object-contain transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-[50px] items-center justify-center rounded-full border-[2px] border-[#a5b9bc] bg-transparent px-8 font-['Inter'] text-[13px] font-bold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00c9a7]"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div className="relative mx-auto min-h-[470px] w-full max-w-[480px] lg:min-h-[500px]">
          <div className="absolute right-[3%] top-0 h-[330px] w-[84%] overflow-hidden rounded-t-[48%] rounded-b-[10px] border border-[#2a666c] bg-[#0b3439]">
            <img
              src={podcastImage}
              alt="A guest sharing their story during a podcast recording"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <span className="absolute left-[1%] top-[17%] z-10 flex h-[57px] w-[57px] items-center justify-center rounded-full border-2 border-[#0c737d] bg-[#032c31]/90 text-[#19c2cc] shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
            <MicrophoneIcon />
          </span>
          <span className="absolute -right-[22px] top-[24%] z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 border-[#0c737d] bg-[#032c31]/90 text-[#19c2cc] shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
            <LightbulbIcon />
          </span>

          <aside className="absolute inset-x-0 bottom-0 z-20 min-h-[158px] rounded-[18px] border border-[#1c5960] bg-[#062c31]/95 p-5 shadow-[0_20px_40px_rgba(0,0,0,0.25)] sm:p-6 lg:p-5">
            <h2 className="font-['Inter'] text-[12px] font-bold uppercase tracking-[0.04em] text-[#7bd5d9]">
              We Invite
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2 ">
              {guestTypes.map((guestType) => (
                <li
                  key={guestType}
                  className="rounded-full border border-[#28727a] bg-[#11464b] px-3 py-2 font-['Inter'] text-[11px] font-medium leading-none text-white"
                >
                  {guestType}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] w-[364px] leading-[1.55] text-[#D1D5DB]">
              to sit down with us, share their experiences, and have
              conversations that go beyond the usual business talk.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default BeOurNextHero;
