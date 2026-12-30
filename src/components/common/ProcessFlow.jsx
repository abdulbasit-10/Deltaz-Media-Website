import StepBadge from "./StepBadge";

const arrowPaths = [
  // swoosh (used after steps 1, 3, 5...)
  { line: "M2 38 C 30 12, 70 8, 104 20", head: "M96.2 10.9 L104 20 L92.2 22.2" },
  // arch (used after steps 2, 4...)
  { line: "M2 40 C 25 4, 75 -2, 104 28", head: "M101 16.4 L104 28 L92.5 24.7" },
];

function FlowArrow({ index, isCyan }) {
  const shape = arrowPaths[index % 2];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 44"
      className={`pointer-events-none absolute left-[calc(100%-45px)] top-[30px] hidden h-[44px] w-[110px] lg:block ${
        isCyan ? "text-[#22d3e3]" : "text-[#0b6f76]"
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={shape.line} />
      <path d={shape.head} />
    </svg>
  );
}

function FlowStep({ step, index, showArrow }) {
  const isCyan = index % 2 === 0;

  return (
    <li className="relative flex min-w-0 flex-col items-center text-center">
      <StepBadge number={step.number} color={isCyan ? "cyan" : "teal"} />
      {showArrow && <FlowArrow index={index} isCyan={isCyan} />}

      <div className="mt-6 flex w-full flex-col items-center gap-3 lg:mt-7">
        <h3 className="max-w-[260px] font-['Inter'] text-[clamp(1rem,1.5vw,1.375rem)] font-semibold leading-[1.25] text-process-heading">
          {step.title}
        </h3>
        <p className="max-w-[300px] font-['Inter'] text-[clamp(0.75rem,0.97vw,0.875rem)] leading-[1.55] text-process-copy">
          {step.description}
        </p>
      </div>
    </li>
  );
}

function ProcessFlow({ id, heading, subtitle, steps = [], className = "" }) {
  const firstRow = steps.slice(0, 3);
  const secondRow = steps.slice(3, 5);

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
          className="max-w-[640px] text-center font-['Plus_Jakarta_Sans'] text-[clamp(2rem,3.34vw,3rem)] font-extrabold leading-tight tracking-[-0.01em] text-process-heading"
        >
          {heading}
        </h2>
        {subtitle && (
          <p className="mt-2 text-center font-['Plus_Jakarta_Sans'] text-[clamp(1rem,1.67vw,1.5rem)] font-medium text-process-copy">
            {subtitle}
          </p>
        )}

        <ol className="mt-10 grid w-full grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-6 lg:mt-12 lg:grid-cols-3 lg:gap-x-5">
          {firstRow.map((step, index) => (
            <FlowStep
              key={step.number}
              step={step}
              index={index}
              showArrow={index < firstRow.length - 1}
            />
          ))}
        </ol>

        {secondRow.length > 0 && (
          <ol className="mt-10 grid w-full grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-6 lg:mt-10 lg:max-w-[56%] lg:gap-x-5">
            {secondRow.map((step, index) => (
              <FlowStep
                key={step.number}
                step={step}
                index={index + 3}
                showArrow={index < secondRow.length - 1}
              />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default ProcessFlow;