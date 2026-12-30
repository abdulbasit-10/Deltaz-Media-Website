import cyanFill from "../../assets/how-step-cyan-fill.svg";
import cyanOutline from "../../assets/how-step-cyan-outline.svg";
import tealFill from "../../assets/how-step-teal-fill.svg";
import tealOutline from "../../assets/how-step-teal-outline.svg";
import connectors from "../../assets/how-step-connectors.svg";

function ProcessSteps({
  id,
  heading,
  intro,            // optional paragraph under the heading
  steps = [],       // [{ number, title, description, emphasis, color?, emphasisItalic? }]
  className = "",
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative isolate w-full overflow-hidden bg-process-background px-5 py-12 sm:px-8 sm:py-14 lg:px-[clamp(48px,5.56vw,80px)] lg:py-16 xl:py-20 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[120px] -top-[65px] -z-10 h-[244px] w-[281px] rounded-full bg-process-glow blur-[20px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[125px] -right-[98px] -z-10 h-[244px] w-[281px] rounded-full bg-process-glow blur-[20px]"
      />

      <div className="mx-auto flex w-full max-w-[1281px] flex-col items-center">
        <h2
          id={`${id}-heading`}
          className="text-center font-['Plus_Jakarta_Sans'] text-[clamp(2rem,3.34vw,2.5rem)] font-extrabold leading-tight tracking-[-0.01em] text-process-heading"
        >
          {heading}
        </h2>

        {intro && (
          <p className="mt-4 max-w-[768px] text-center font-['Plus_Jakarta_Sans'] text-sm leading-[1.6] text-process-copy sm:text-lg font-medium">
            {intro}
          </p>
        )}

        <div className="relative mt-8 w-full sm:mt-10 lg:mt-[38px]">
          <img
            src={connectors}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[2px] hidden max-w-none -translate-x-1/2 scale-[0.72] min-[1200px]:scale-100 lg:block"
          />

          <ol className="relative grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-0">
            {steps.map((step, index) => {
              // Alternate cyan / teal unless the step sets its own color
              const color = step.color ?? (index % 2 === 0 ? "cyan" : "teal");
              const isCyan = color === "cyan";
              const fill = isCyan ? cyanFill : tealFill;
              const outline = isCyan ? cyanOutline : tealOutline;
              const italic = step.emphasisItalic ?? true;

              return (
                <li
                  key={step.number}
                  className="flex min-w-0 flex-col items-center text-center"
                >
                  <div className="relative flex h-[111px] w-[114px] shrink-0 items-center justify-center max-lg:origin-top max-lg:scale-[0.78] max-lg:-mb-[24px]">
                    <img
                      src={fill}
                      alt=""
                      aria-hidden="true"
                      className="absolute left-[6.47px] top-[6.48px] block max-w-none"
                    />
                    <img
                      src={outline}
                      alt=""
                      aria-hidden="true"
                      className="absolute left-0 top-0 block max-w-none"
                    />
                    <span
                      className={`relative z-10 font-['Be_Vietnam_Pro'] text-[clamp(1.5rem,2.4vw,2.16rem)] font-medium leading-none tracking-[-0.04em] ${
                        isCyan ? "text-process-heading" : "text-white"
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>

                  <div className="mt-6 flex w-full flex-col items-center gap-[10px] lg:mt-[18px] lg:gap-4 xl:mt-[28px]">
                    <h3 className="w-full font-['Plus_Jakarta_Sans'] text-[clamp(1rem,1.67vw,1.5rem)] font-semibold leading-[1.25] tracking-[0.01em] text-process-heading">
                      {step.title}
                    </h3>
                    <p className="max-w-[293px] font-['Plus_Jakarta_Sans'] text-[clamp(0.75rem,1.12vw,1rem)] font-normal leading-[1.38] tracking-[0.01em] text-process-copy">
                      {step.description}
                      {step.emphasis && (
                        <>
                          {" "}
                          <span className={italic ? "font-medium italic" : "font-medium"}>
                            {step.emphasis}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default ProcessSteps;