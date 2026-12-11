const storyCards = [
  {
    label: "Our Mission",
    heading: "Making Digital Growth Simpler and More Meaningful.",
    description:
      "To empower businesses with creative, strategic, and results-focused digital solutions that strengthen their presence, build trust, and create measurable business opportunities.",
    icon: "mission",
  },
  {
    label: "Our Vision",
    heading: "To Be the Growth Partner Businesses Trust.",
    description:
      "To become a trusted digital growth partner for ambitious businesses in the UAE and beyond, recognized for creativity, innovation, transparency, and meaningful results.",
    icon: "vision",
  },
];

function StoryIcon({ type }) {
  return (
    <svg
      aria-hidden="true"
      className="h-[19px] w-[19px]"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {type === "mission" ? (
        <>
          <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5" />
          <path d="M12 7a5 5 0 1 0 5 5" />
          <path d="m12 12 7-7" />
          <path d="M15.5 5H19v3.5" />
        </>
      ) : (
        <>
          <path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" />
          <circle cx="12" cy="12" r="2.7" />
          <path d="M12 2.5v1.2M4.6 4.6l.9.9m13-0.9-.9.9" />
        </>
      )}
    </svg>
  );
}

function AboutStory() {
  return (
    <section
      id="about-story"
      aria-label="Our mission and vision"
      className="
        bg-[#032D31] px-5 py-12
        font-['Outfit'] text-[#062d30]
        sm:px-8 sm:py-14
        lg:min-h-[502px] lg:px-10 lg:py-[80px]
      "
    >
      <div
        className="
          mx-auto grid w-full max-w-[1104px] grid-cols-1 gap-6
          sm:grid-cols-2 sm:gap-6
          lg:min-h-[342px] lg:grid-cols-2 lg:gap-[60px]
        "
      >
        {storyCards.map((card) => (
          <article
            key={card.label}
            className="
              flex min-h-[300px] flex-col  items-start
              rounded-[14px] bg-white p-6
              sm:p-7
              lg:min-h-[342px] lg:p-[30px]
            "
          >
            <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[11px] bg-[#00383C] text-white">
              <StoryIcon type={card.icon} />
            </span>

            <p className="mt-[14px] text-[16px] font-medium leading-[1.4] text-[#007D87]">
              {card.label}
            </p>

            <h2 className="mt-4 max-w-[440px] font-['Manrope'] text-[19px] font-bold leading-[1.2] tracking-[-0.025em] text-[#062D31] sm:text-[28px]">
              {card.heading}
            </h2>

            <p className="mt-[10px] max-w-[465px] text-[14px] leading-[1.55] text-[#687174]">
              {card.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AboutStory;
