import podcastIcon from "../../assets/full podcast.png";
import reelsIcon from "../../assets/reels.png";
import linkedinIcon from "../../assets/linkedin black.png";
import instagramIcon from "../../assets/Instagram.png";
import founderIcon from "../../assets/ceos.png";
import quotesIcon from "../../assets/quotes.png";
import socialContentIcon from "../../assets/Read icon.png";

const assets = [
  { icon: podcastIcon, title: "Full Podcast Episode" },
  { icon: reelsIcon, title: "Short-Form Video Clips" },
  { icon: linkedinIcon, title: "LinkedIn Video Content" },
  { icon: instagramIcon, title: "Instagram Reels" },
  { icon: founderIcon, title: "Founder/CEO thought leadership clips" },
  { icon: quotesIcon, title: "Key insights and quotes" },
  { icon: socialContentIcon, title: "Social media content" },
  { icon: reelsIcon, title: "Professional video assets for your personal brand" },
];

function BeOurNextDistribution() {
  return (
    <section
      aria-labelledby="distribution-heading"
      className="bg-white px-5 py-16 font-['Manrope'] text-[#0A3034] md:px-8 md:py-20 lg:p-20"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7 lg:min-h-[689px] lg:px-8">
        <header className="mx-auto flex w-full max-w-[768px] flex-col items-center gap-[14px] text-center">
          <p className="font-['Inter'] text-[12px] font-semibold leading-5 text-[#23676B] sm:text-[14px]">
            What Happens When You Join Us?
          </p>
          <h2
            id="distribution-heading"
            className="font-['Arimo'] text-[clamp(28px,4vw,48px)] font-bold leading-[1.05] tracking-[-0.025em]"
          >
            One Conversation Has Multiple
            <span className="block">Ways to Be Seen.</span>
          </h2>
          <p className="max-w-[768px] text-[13px] leading-[1.55] text-[#71858A] sm:text-[15px]">
            Your podcast appearance isn&apos;t just about the episode. With
            professional recording and content production, your conversation
            can become a collection of assets for your personal brand.
          </p>
          <p className="mt-3 text-[13px] leading-5 text-[#71858A] sm:text-[15px]">
            Depending on the feature, content can include:
          </p>
        </header>

        <ul className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4 md:gap-7">
          {assets.map(({ icon, title }) => (
            <li
              key={title}
              className="flex min-h-[142px] flex-col rounded-[16px] border border-[#E5ECEA] bg-[#F4F9F8] p-5 shadow-[0_8px_18px_rgba(10,48,52,0.16)] md:min-h-[173px] md:p-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[#C6F0EB]">
                <img
                  src={icon}
                  alt=""
                  aria-hidden="true"
                  className="h-6 w-6 object-contain"
                />
              </span>
              <span className="mt-5 font-['Arimo'] text-[14px] font-bold leading-[1.35] sm:text-[15px]">
                {title}
              </span>
            </li>
          ))}
        </ul>

        <p className="text-center font-['Arimo'] text-[13px] font-bold leading-5 sm:text-[15px]">
          One conversation can give your audience multiple reasons to discover
          you.
        </p>
      </div>
    </section>
  );
}

export default BeOurNextDistribution;