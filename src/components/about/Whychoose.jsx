const capabilities = [
  {
    title: "Strategy-First Thinking",
    description:
      "We understand your goals before recommending solutions.",
    icon: "strategy",
  },
  {
    title: "Creative Meets Performance",
    description:
      "We combine fresh ideas with purposeful execution.",
    icon: "creative",
  },
  {
    title: "Transparent Communication",
    description:
      "Clear conversations, practical recommendations, and meaningful reporting.",
    icon: "communication",
  },
  {
    title: "Dedicated Client Support",
    description:
      "We believe strong partnerships are built on responsiveness, reliability, and consistent communication.",
    icon: "support",
  },
  {
    title: "Connected Digital Expertise",
    description:
      "From strategy and content to marketing and development, we bring the right capabilities together.",
    icon: "expertise",
  },
  {
    title: "A Partnership Mindset",
    description:
      "We treat your business goals as shared priorities, not just another project.",
    icon: "partnership",
  },
];

function Whychoose() {
  return (
    <section
      id="why-choose"
      aria-labelledby="why-choose-heading"
      className="
        relative isolate min-h-[873px] overflow-hidden
        bg-[#032D31] px-5 py-12
        font-['Outfit'] text-white
        sm:px-8 sm:py-14
        lg:px-20 lg:py-20
      "
    >
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -left-32 top-1/3 -z-10
          h-[500px] w-[500px] rounded-full bg-[#007F78]/10 blur-[130px]
        "
      />

      <div
        className="mx-auto w-full max-w-[1280px]"
      >
        <div
          className="flex flex-col items-start"
        >
          <p className="flex items-center gap-2 text-[12px] font-medium leading-4 text-[#24cbbd]">
            <span aria-hidden="true" className="h-px w-[22px] bg-[#2ec1b7]" />
            Why Choose Deltaz Media
            <span aria-hidden="true" className="h-px w-[22px] bg-[#2ec1b7]" />
          </p>

          <h2
            id="why-choose-heading"
            className="
              mt-3 max-w-[760px] font-['Manrope']
              text-[30px] font-extrabold leading-[1.15] tracking-[-0.035em]
              sm:text-[36px] lg:text-[38px]
            "
          >
            Your Business Deserves More Than
            <br className="hidden sm:block" /> Just Another Agency.
          </h2>
        </div>

        <div
          className="
            mt-10 grid grid-cols-1 gap-5
            sm:grid-cols-2
            lg:mt-[62px] lg:grid-cols-3 lg:gap-x-[37px] lg:gap-y-[36px]
          "
        >
          {capabilities.map((capability) => (
            <article
              key={capability.title}
              className="
                flex min-h-[210px] flex-col items-start
                rounded-[8px] bg-[#f3f8f8] p-6 text-[#0b1718]
                lg:h-[230px]
              "
            >
              <span className="flex h-[56px] w-[56px] items-center justify-center rounded-[16px] bg-[#00383c] text-white">
                <CapabilityIcon type={capability.icon} />
              </span>

              <h3 className="mt-4 text-[18px] font-bold leading-[1.25] sm:text-[22px]">
                {capability.title}
              </h3>

              <p className="mt-2 sm:text-[16px] text-[14px] leading-[1.45] text-[#536164]">
                {capability.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CapabilityIcon({ type }) {
  const iconPaths = {
    strategy: (
      <>
        <path d="M12 3 5 6v5c0 4.5 2.8 7.7 7 10 4.2-2.3 7-5.5 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    creative: (
      <>
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
      </>
    ),
    communication: (
      <>
        <path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 3v-3a2 2 0 0 1-3-2V6a2 2 0 0 1 2-2Z" />
        <path d="M8 9h8m-8 4h6" />
      </>
    ),
    support: (
      <>
        <path d="M4 13v-2a8 8 0 0 1 16 0v2" />
        <path d="M4 12H3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3v-7H4Zm16 0h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3v-7h2Z" />
        <path d="M17 19a5 5 0 0 1-5 3" />
      </>
    ),
    expertise: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M7 9a5 5 0 0 1 9.5-2M17 15a5 5 0 0 1-9.5 2" />
        <path d="m16 5 1 .5-.5 1m-8 12-1-.5.5-1" />
      </>
    ),
    partnership: (
      <>
        <path d="m8 12 2.5 2.5a2 2 0 0 0 2.8 0l4.2-4.2" />
        <path d="m3 9 4-4 4 3-4 4-4-3Zm18 0-4-4-4 3 4 4 4-3Z" />
        <path d="m5 14 4 4m-1-6 5 5m-2-3 3 3m4-6-4 4" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      className="h-[24px] w-[24px]"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {iconPaths[type]}
    </svg>
  );
}
export default Whychoose;