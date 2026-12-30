import blackArrowIcon from "../../assets/meteor-icons arrow-up-right (black).png";
import whiteArrowIcon from "../../assets/meteor-icons_arrow-up-right (white).png";

function CTAButton({ label, href, variant = "primary" }) {
  const base =
    "inline-flex min-h-[56px] w-full max-w-[320px] items-center justify-center gap-[10px] rounded-full px-5 font-['Inter'] text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none sm:w-auto sm:max-w-none sm:px-[22px]";

  if (variant === "outline") {
    return (
      <a
        href={href}
        className={`${base} border border-white bg-transparent !text-white hover:bg-white hover:!text-[#00757C]`}
      >
        {label}
      </a>
    );
  }

  return (
    <a
      href={href}
      className={`${base} group border border-white/60 bg-[#b9f0f1]/55 !text-[#07383b] shadow-[0_4px_12px_rgba(0,76,82,0.18)] hover:border-white hover:bg-transparent hover:!text-white`}
    >
      <span>{label}</span>
      <span className="relative h-4 w-4 shrink-0">
        <img
          src={blackArrowIcon}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-contain transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-0 motion-reduce:transition-none"
        />
        <img
          src={whiteArrowIcon}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-contain opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 motion-reduce:transition-none"
        />
      </span>
    </a>
  );
}

function CTACard({
  id = "cta",
  heading,
  subheading,
  paragraphs = [],
  buttons = [],
  afterParagraphs = [],

  // Sizes: pass a Tailwind size class to replace the default
  headingSize = "text-[24px] sm:text-[30px]",
  subheadingSize = "text-sm sm:text-base",
  paragraphSize = "text-xs sm:text-sm",

  className = "",      // extra classes for the outer section
  cardClassName = "",  // extra classes for the card
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`flex w-full items-center justify-center border-b border-[#20d4e3] bg-white px-6 py-10 sm:px-8 sm:py-14 lg:px-[clamp(48px,8.125vw,117px)] lg:py-[72px] ${className}`}
    >
      <div
        className={`relative flex w-full max-w-[1188px] items-center justify-center overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#08c2c9_0%,#00a4aa_43%,#006d70_100%)] px-6 py-10 shadow-[0_12px_28px_rgba(0,111,118,0.16)] sm:px-10 sm:py-12 lg:px-14 lg:py-[72px] ${cardClassName}`}
      >
        {/* Soft highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[130px] top-[-120px] h-[360px] w-[270px] rounded-full bg-[#b9f0f1]/35 blur-[75px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[185px] left-1/2 h-[300px] w-[680px] -translate-x-1/2 rounded-full bg-[#005f66]/40 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[110px] -right-[100px] h-[270px] w-[330px] rounded-full bg-[#86eef0]/20 blur-[80px]"
        />

        <div className="relative z-10 flex w-full max-w-[898px] flex-col items-center gap-6 text-center">
          <div className="flex flex-col items-center gap-3">
            <h2
              id={`${id}-heading`}
              className={`max-w-[800px] font-['Plus_Jakarta_Sans'] font-bold leading-[1.16] tracking-[-0.5px] text-white ${headingSize}`}
            >
              {heading}
            </h2>

            {subheading && (
              <p
                className={`font-['Inter'] font-medium leading-[1.5] text-white ${subheadingSize}`}
              >
                {subheading}
              </p>
            )}

            {paragraphs.map((text, index) => (
              <p
                key={index}
                className={`max-w-[720px] font-['Inter'] font-normal leading-[1.55] text-white/85 ${paragraphSize}`}
              >
                {text}
              </p>
            ))}
          </div>

          {buttons.length > 0 && (
            <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
              {buttons.map((button, index) => (
                <CTAButton
                  key={button.label}
                  {...button}
                  variant={button.variant ?? (index === 0 ? "primary" : "outline")}
                />
              ))}
            </div>
          )}

          {afterParagraphs.length > 0 && (
            <div className="flex flex-col items-center gap-3">
              {afterParagraphs.map((text, index) => (
                <p
                  key={index}
                  className={`max-w-[720px] font-['Inter'] font-normal leading-[1.55] text-white/80 ${paragraphSize}`}
                >
                  {text}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default CTACard;