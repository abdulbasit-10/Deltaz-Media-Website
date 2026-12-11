import heroImage from "../../assets/Image for why choose us.png";

const principles = [
  { title: "Strategy", icon: "strategy" },
  { title: "Creativity", icon: "creativity" },
  { title: "Technology", icon: "technology" },
  { title: "Execution", icon: "execution" },
];

function PrincipleIcon({ name }) {
  const iconPaths = {
    strategy: (
      <>
        <path d="M4 17V9" />
        <path d="M9 17V5" />
        <path d="M14 17v-6" />
        <path d="M3 19h12" />
      </>
    ),
    creativity: (
      <>
        <path d="m10 2 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" />
        <path d="m17 14 1.2 2.8L21 18l-2.8 1.2L17 22l-1.2-2.8L13 18l2.8-1.2L17 14Z" />
      </>
    ),
    technology: (
      <>
        <path d="m8 7-5 5 5 5" />
        <path d="m16 7 5 5-5 5" />
        <path d="m14 4-4 16" />
      </>
    ),
    execution: (
      <path d="m4 12 5 5L20 6" />
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="h-[22px] w-[22px]"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {iconPaths[name]}
    </svg>
  );
}

function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="
        relative isolate flex min-h-[637px] flex-col overflow-hidden
        bg-[#032D31] px-5 pb-12 pt-14 text-white
        sm:px-8
        lg:px-0 lg:pb-[80px] lg:pt-[91px]
      "
    >
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(3,45,49,0.94)_0%,rgba(3,45,49,0.84)_52%,rgba(3,45,49,0.88)_100%)]"
      />

      <div
        className="
          relative mx-auto flex w-full flex-1 flex-col gap-10
          lg:mx-0 lg:ml-[5.55vw] lg:mr-[3.6vw] lg:grid
          lg:w-auto lg:grid-cols-[minmax(0,1fr)_minmax(300px,394px)] lg:gap-0
        "
      >
        <div className="flex flex-col lg:min-h-[368px] lg:pr-8">
          <p className="text-[13px] font-semibold leading-5 text-[#08C3C2]">
            About Deltaz Media
          </p>

          <h1
            id="about-hero-heading"
            className="
              mt-1 max-w-[780px] font-['Manrope'] text-[34px] font-extrabold
              leading-[1.2] tracking-[-0.045em]
              sm:text-[40px] sm:leading-[1.18]
              lg:text-[70px] lg:leading-[1.3]
            "
          >
            Bringing <span className="text-[#10A6B1]">Clarity</span> to Your
            <br className="hidden sm:block" /> Digital Presence
          </h1>

          <div className="mt-16 max-w-[914px] space-y-2 text-[16px] leading-[1.45] text-[#D4E1E2]">
            <p>
              Deltaz Media is a UAE-based digital marketing and creative agency
              helping ambitious businesses build stronger brands, connect with
              the right audiences, and create meaningful growth opportunities.
            </p>
            <p className="text-[#B9CCCE]">
              We bring strategy, creativity, technology, and execution together
              to make digital marketing simpler, smarter, and more effective for
              the businesses we work with.
            </p>
          </div>
        </div>

        <div
          aria-label="Our capabilities"
          className="
            grid h-[298px] w-full grid-cols-2 gap-3 rounded-[22px]
            border border-[#487176]/60 bg-[#062B2F]/75 p-3
            shadow-[0_12px_36px_rgba(0,0,0,0.18)] backdrop-blur-sm
            sm:max-w-[394px] sm:p-4
            lg:mt-[53px] lg:h-[298px] lg:w-[394px] lg:p-3
          "
        >
          {principles.map((principle) => (
            <div
              key={principle.title}
              className="
                flex min-h-0 flex-col items-start justify-center gap-2
                rounded-[14px] border border-white/[0.025]
                bg-[#153D42]/90 px-3 py-2
                sm:px-4
              "
            >
              <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[9px] bg-[#1C5960]/75 text-[#35D2D1] ">
                <PrincipleIcon name={principle.icon} />
              </span>
              <span className="text-[18px] mt-2 font-medium leading-4 text-white">
                {principle.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="
          relative mx-auto mt-10 flex min-h-[64px] w-full max-w-[1280px]
          items-center gap-4 rounded-[18px] border-2 border-[#426B70]/70
          bg-[#032D31]/65 px-4 py-4 text-[12px] leading-5
          text-white backdrop-blur-sm
          sm:px-6
          lg:mt-14 lg:min-h-[84px] lg:px-7
        "
      >
        <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border border-[#2B7378] bg-[#0A4145] text-[#2AD0CE]">
          <svg
            aria-hidden="true"
            className="h-[18px] w-[18px]"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 10.5v5" />
            <path d="M12 7.5h.01" />
          </svg>
        </span>
        <p className="font-semibold text-lg ">
          We believe great marketing isn’t about doing more.{" "}
          <span className="text-[#18C6C7]">
            It’s about doing what matters.
          </span>
        </p>
      </div>
    </section>
  );
}

export default AboutHero;
