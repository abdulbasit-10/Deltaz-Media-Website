import approachImage from "../../assets/Story image.png";

const approachSteps = [
  "Understand the business first",
  "Build the right solutions around it",
];

function AboutApproach() {
  return (
    <section
      id="about-approach"
      aria-labelledby="approach-heading"
      className="
        relative isolate overflow-hidden bg-[#eff8f8]
        px-6 py-14 font-['Outfit'] text-[#062d30]
        sm:px-10 sm:py-16
        lg:min-h-[587px] lg:px-[5.55vw] lg:py-[80px]
      "
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgba(201,246,247,0.65)_0%,transparent_38%),radial-gradient(ellipse_at_0%_100%,rgba(206,245,241,0.5)_0%,transparent_32%)]"
      />

      <div
        className="
          mx-auto grid w-full max-w-[1281px] items-center gap-10
          lg:min-h-[427px] lg:grid-cols-[minmax(0,609px)_minmax(0,1fr)]
          lg:gap-[39px]
        "
      >
        <div className="flex flex-col gap-2 lg:min-h-[367px] lg:justify-center">
          <p className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.04em] text-[#00676d]">
            <span aria-hidden="true" className="h-px w-[22px] bg-[#348c90]" />
            Who We Are
            <span aria-hidden="true" className="h-px w-[22px] bg-[#348c90]" />
          </p>

          <h2
            id="approach-heading"
            className="
              max-w-[560px] font-['Manrope'] text-[30px] font-extrabold
              leading-[1.08] tracking-[-0.045em]
              sm:text-[36px] lg:text-[50px]
            "
          >
            Deltaz Media is More
            <br className="hidden sm:block" /> Than an Agency.
          </h2>

          <div className="mt-2 max-w-[609px] space-y-3 text-[16px] leading-[1.55] text-[#506266]">
            <p>
              We’re a team driven by ideas, creativity, and a shared commitment
              to helping businesses succeed.
            </p>
            <p>
              From startups finding their place in the market to established
              companies looking to expand, we work alongside our clients to
              understand their challenges, identify opportunities, and turn
              ambitious goals into actionable strategies.
            </p>
          </div>
        </div>

        <div
          aria-label="Our simple approach"
          className="
            grid w-full grid-cols-1 gap-3
            sm:grid-cols-[minmax(0,1fr)_minmax(180px,0.65fr)]
            sm:items-stretch sm:gap-2
            lg:h-[367px] lg:grid-cols-[minmax(0,366px)_minmax(0,238px)]
          "
        >
          <div className="relative min-h-[260px] overflow-visible sm:min-h-[300px] lg:min-h-0">
            <img
              src={approachImage}
              alt="A team working together to plan a business strategy"
              className="h-full min-h-[260px] w-full rounded-[20px] object-cover object-center sm:min-h-[300px] lg:min-h-0"
            />
            <div className="
              absolute left-4 top-4 z-10 rounded-[12px] bg-white
              px-4 py-[10px] text-[#062d30]
              shadow-[0_8px_20px_rgba(0,35,38,0.18)]
              sm:-left-[72px] sm:top-[14px]
            ">
              <p className="text-[26px] font-semibold leading-5 text-[#188c94]">
                Our approach
              </p>
              <p className="text-[21px] font-bold leading-5 mt-2">is simple:</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-rows-2 lg:gap-[10px]">
            {approachSteps.map((step, index) => (
              <article
                key={step}
                className="
                  flex min-h-[144px] flex-col justify-center rounded-[22px]
                  bg-[#032f32] px-5 py-5 text-white
                  sm:min-h-0 sm:px-6
                  lg:rounded-[22px] lg:px-6
                "
              >
                <span className="mb-2 flex h-[21px] w-[21px] items-center justify-center rounded-full bg-[#00C9A7] text-[14px] font-bold leading-none text-[#00383b]">
                  {index + 1}
                </span>
                <h3 className="max-w-[190px] text-[19px]  leading-[1.05] tracking-[-0.025em] sm:text-[30px]">
                  {step}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutApproach;
