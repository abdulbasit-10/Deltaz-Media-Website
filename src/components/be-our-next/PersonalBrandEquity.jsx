const chips = ["Recognize", "Trust", "Remember"];

// Decorative waveform bar heights (px)
const waveform = [
  28, 52, 36, 84, 60, 120, 76, 150, 96, 64, 110, 70, 140, 88, 56, 100, 44, 72,
  32, 58, 24,
];

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5 shrink-0 text-[#3fd0c9]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 8.5l3 3 6-6.5" />
    </svg>
  );
}

function PersonalBrandEquity() {
  return (
    <section
      aria-labelledby="brand-equity-heading"
      className="relative isolate w-full overflow-hidden rounded-[12px] border border-[#0f4a52]/60 bg-[linear-gradient(182.95deg,#052329_-1.3%,#08323B_91.5%)] px-5 py-14 text-white sm:px-8 sm:py-16 lg:flex lg:min-h-[447px] lg:items-center lg:p-20"
    >
      {/* Waveform decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 top-0 -z-10 hidden items-center gap-[10px] pr-10 opacity-25 lg:flex xl:pr-[120px]"
      >
        {waveform.map((height, index) => (
          <span
            key={index}
            style={{ height }}
            className="block w-[6px] rounded-full bg-[#2a7a82]"
          />
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-[1144px] flex-col gap-[18px]">
        <h2
          id="brand-equity-heading"
          className="font-['Plus_Jakarta_Sans'] text-[clamp(1.75rem,3.34vw,3rem)] font-extrabold leading-[1.15] tracking-[-0.02em]"
        >
          Your Story Can Build More Than{" "}
          <span className="text-[#3aa7ae]">Visibility.</span>
        </h2>

        <p className="font-['Plus_Jakarta_Sans'] text-base font-semibold leading-6 text-[#2fb8b8] sm:text-lg">
          Turn a Conversation Into Personal Brand Equity.
        </p>

        <p className="max-w-[1000px] font-['Plus_Jakarta_Sans'] text-[13px] leading-[1.65] text-[#d3e4e6] sm:text-sm">
          A podcast gives people a chance to experience your expertise in a way
          a profile or company website cannot. They hear how you think. They
          understand what you know. They get a sense of the person behind the
          business. And when that content continues to appear across your
          digital presence, one conversation can contribute to something much
          bigger:
        </p>

        <div className="mt-3 flex w-full max-w-[725px] flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <p className="font-['Plus_Jakarta_Sans'] text-base font-medium text-white sm:text-lg">
            A personal brand people
          </p>
          <ul className="flex flex-wrap gap-3">
            {chips.map((chip) => (
              <li
                key={chip}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#1b6a70] bg-[#0a3f46]/70 px-5 font-['Plus_Jakarta_Sans'] text-xs font-semibold text-white sm:text-[13px]"
              >
                <CheckIcon />
                {chip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default PersonalBrandEquity;