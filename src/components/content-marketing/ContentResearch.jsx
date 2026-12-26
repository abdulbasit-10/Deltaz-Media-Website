const focusAreas = [
  {
    number: "01",
    title: "Business relevance",
    description: "Content aligned with your services, audience, and priorities.",
  },
  {
    number: "02",
    title: "Research-led planning",
    description:
      "Topics and messaging informed by search demand and audience needs.",
  },
  {
    number: "03",
    title: "Clear communication",
    description:
      "Content that explains your value without unnecessary complexity.",
  },
  {
    number: "04",
    title: "Consistent brand messaging",
    description:
      "A recognizable voice across your website and marketing channels.",
  },
  {
    number: "05",
    title: "Practical execution",
    description:
      "Defined content requirements, structured workflows, and ongoing improvements where needed.",
  },
];

function ContentResearch() {
  return (
    <section
      id="content-research"
      aria-labelledby="research-heading"
      className="w-full bg-[#032c31] px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-[80px] lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-[38px]">
        <div className="flex w-full flex-col items-center gap-[34px] text-center">
          <div className="flex max-w-[768px] flex-col items-center gap-3">
            <p className="font-['Plus_Jakarta_Sans'] text-[21px] font-bold leading-[22px] tracking-[1.2px] text-[#00c9a7] uppercase">
              Why Work With Deltaz Media?
            </p>
            <h2
              id="research-heading"
              className="font-['Plus_Jakarta_Sans'] text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[55px] text-white"
            >
              Content With a Clear Purpose.
            </h2>
          </div>

          <div className="flex max-w-[1216px] flex-col items-center gap-[14px] text-[#d1d5db]">
            <p className="font-['Plus_Jakarta_Sans'] text-[16px] leading-[24px]">
              We approach content marketing as part of a wider business and digital marketing strategy.
            </p>
            <p className="max-w-[758px] font-['Plus_Jakarta_Sans'] text-[15px] leading-[24px]">
              Our work connects research, SEO, brand messaging, and content development to help businesses maintain a consistent presence across relevant channels.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-6">
          <h3 className="font-['Plus_Jakarta_Sans'] text-[24px] font-bold leading-[32.4px] text-white">
            We focus on:
          </h3>

          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
            {focusAreas.map((area, index) => (
              <article
                key={area.number}
                className={`min-h-[207px] rounded-[16px] border border-white/10 bg-[#05484a] px-[25px] py-[25px] md:col-span-1 lg:col-span-2 ${index === 3 ? "lg:col-start-2" : ""}`}
              >
                <p className="font-['Plus_Jakarta_Sans'] text-[30px] font-extrabold leading-[36px] text-[#00c9a7]">
                  {area.number}
                </p>
                <h4 className="mt-3 font-['Arimo'] text-[24px] font-bold leading-[32.4px] text-white">
                  {area.title}
                </h4>
                <p className="mt-1 font-['Plus_Jakarta_Sans'] text-[16px] leading-[24px] text-[#d1d5db]">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentResearch;
