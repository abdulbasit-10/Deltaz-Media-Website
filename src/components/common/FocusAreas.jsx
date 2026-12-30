function FocusAreas({
  id,
  eyebrow,
  heading,
  paragraphs = [],
  listHeading = "We focus on:",
  items = [],
  className = "",
}) {
  const remainder = items.length % 3;

  // Center an incomplete last row on large screens (3 columns, each card spans 2 of 6)
  function positionClass(index) {
    if (remainder === 2 && index === items.length - 2) return "lg:col-start-2";
    if (remainder === 1 && index === items.length - 1) return "lg:col-start-3";
    return "";
  }

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`w-full bg-[#032c31] px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-[80px] lg:py-20 ${className}`}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-[38px]">
        {/* Header */}
        <div className="flex w-full flex-col items-center gap-[34px] text-center">
          <div className="flex max-w-[768px] flex-col items-center gap-3">
            {eyebrow && (
              <p className="font-['Plus_Jakarta_Sans'] text-[clamp(1rem,1.46vw,1.3125rem)] font-bold uppercase leading-[22px] tracking-[1.2px] text-[#00c9a7]">
                {eyebrow}
              </p>
            )}
            <h2
              id={`${id}-heading`}
              className="font-['Plus_Jakarta_Sans'] text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.15] text-white"
            >
              {heading}
            </h2>
          </div>

          {paragraphs.length > 0 && (
            <div className="flex max-w-[1216px] flex-col items-center gap-[14px] text-[#d1d5db]">
              {paragraphs.map((text, index) => (
                <p
                  key={index}
                  className="max-w-[758px] font-['Plus_Jakarta_Sans'] text-[15px] leading-[24px] sm:text-[16px]"
                >
                  {text}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Cards */}
        <div className="flex w-full flex-col gap-6">
          {listHeading && (
            <h3 className="font-['Plus_Jakarta_Sans'] text-[24px] font-bold leading-[32.4px] text-white">
              {listHeading}
            </h3>
          )}

          <ul className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
            {items.map((item, index) => (
              <li
                key={item.number ?? item.title}
                className={`min-h-[207px] rounded-[16px] border border-white/10 bg-[#05484a] p-[25px] md:col-span-1 lg:col-span-2 ${positionClass(index)}`}
              >
                <p className="font-['Plus_Jakarta_Sans'] text-[30px] font-extrabold leading-[36px] text-[#00c9a7]">
                  {item.number ?? String(index + 1).padStart(2, "0")}
                </p>
                <h4 className="mt-3 font-['Arimo'] text-[24px] font-bold leading-[32.4px] text-white">
                  {item.title}
                </h4>
                <p className="mt-1 font-['Plus_Jakarta_Sans'] text-[16px] leading-[24px] text-[#d1d5db]">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default FocusAreas;