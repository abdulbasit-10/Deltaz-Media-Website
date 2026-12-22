import foundersIcon from "../../assets/Founders.png";
import startupIcon from "../../assets/Startup.png";
import leadershipIcon from "../../assets/leadership.png";
// Change these three to your real file names:
import entrepreneurIcon from "../../assets/leadership.png";
import businessLeaderIcon from "../../assets/leadership.png";
import creatorIcon from "../../assets/leadership.png";

const guestTypes = [
  [foundersIcon, "CEOs & Founders", "Share the decisions, experiences, and lessons behind the business you’re building."],
  [startupIcon, "Startup Owners", "Talk about the idea, challenge, pivot, or opportunity that brought your startup to life."],
  [entrepreneurIcon, "Entrepreneurs", "Tell us what building a business has taught you that no textbook could."],
  [leadershipIcon, "Industry Experts", "Bring your perspective, expertise, and predictions to the conversation."],
  [businessLeaderIcon, "Business Leaders", "Talk leadership, growth, change, and the realities behind your role."],
  [creatorIcon, "Creators & Professionals", "Share the experience and expertise that shaped your career."],
];

function BeOurNextGuests() {
  return (
    <section
      aria-labelledby="guests-heading"
      className="bg-[#F2F9F8] px-5 py-14 font-['Manrope'] text-[#12383C] sm:px-8 sm:py-16 lg:p-20"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-[38px] lg:px-8">
        <header className="w-full max-w-[768px] text-center">
          <h2
            id="guests-heading"
            className="mx-auto max-w-[600px] font-['Plus_Jakarta_Sans'] text-[clamp(2rem,3.9vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em]"
          >
            Who Should Be Sitting Across From Us?
          </h2>
          <p className="pt-2 font-['Plus_Jakarta_Sans'] text-sm leading-6 text-[#3d5559] sm:text-base">
            If You’ve Built Something, Learned Something or Have Something Worth
            Saying — You.
          </p>
        </header>

        <ul className="grid w-full auto-rows-fr grid-cols-1 gap-x-7 gap-y-[14px] sm:grid-cols-2 lg:grid-cols-3">
          {guestTypes.map(([icon, title, description]) => (
            <li
              key={title}
              className="flex min-h-[200px] flex-col items-start rounded-[16px] bg-white p-6 shadow-[0_14px_30px_rgba(11,46,51,0.10)] lg:min-h-[242px] lg:p-7"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[#C6F0EB]">
                <span
                  aria-hidden="true"
                  className="h-6 w-6 bg-[#0b3b40]"
                  style={{
                    WebkitMaskImage: `url("${icon}")`,
                    WebkitMaskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    WebkitMaskSize: "contain",
                    maskImage: `url("${icon}")`,
                    maskRepeat: "no-repeat",
                    maskPosition: "center",
                    maskSize: "contain",
                  }}
                />
              </span>
              <h3 className="mt-6 font-['Manrope'] text-lg font-bold leading-6">
                {title}
              </h3>
              <p className="mt-2 font-['Manrope'] text-[13px] leading-[1.6] text-[#5f7377]">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default BeOurNextGuests;