import { Link } from "react-router-dom";

import cardArrow from "../../assets/shared-service-arrow.svg";
import cardBackground from "../../assets/services-performance-background.png";

function ServiceCards({ id, title, description, services }) {
  const headingId = `${id}-heading`;
  const headingText = Array.isArray(title) ? title.join(" ") : title;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="relative isolate overflow-hidden bg-[#032c31] px-5 py-14 font-['Plus_Jakarta_Sans'] text-white sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <img
          src={cardBackground}
          alt=""
          aria-hidden="true"
          className="absolute left-0 top-[-2.82%] h-[103.33%] w-full max-w-none rotate-90 object-fill opacity-[0.15]"
        />
      </div>

      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-10 max-w-[768px] text-center sm:mb-12 lg:mb-16">
          <h2
            id={headingId}
            aria-label={headingText}
            className="font-['Plus_Jakarta_Sans'] text-[32px] font-extrabold leading-[1.15] text-white sm:text-[40px] lg:text-[48px] lg:leading-[55px]"
          >
            {Array.isArray(title)
              ? title.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))
              : title}
          </h2>
          {description && (
            <p className="mx-auto mt-4 max-w-[720px] text-[14px] leading-6 text-[#d1d5db] sm:text-[16px]">
              {description}
            </p>
          )}
        </header>

        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`flex min-h-[390px] min-w-0 flex-col justify-between rounded-[16px] border border-white/10 bg-[#04363c] p-6 sm:p-8 xl:min-h-[500px] xl:p-[41px] ${
                services.length % 2 === 1 && index === services.length - 1
                  ? "lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-[529px]"
                  : ""
              }`}
            >
              <div>
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-4 sm:gap-[18px]">
                    <span className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[16px] bg-[#00c9a71a]">
                      <img
                        src={service.icon}
                        alt=""
                        aria-hidden="true"
                        className="block h-auto w-auto max-h-[30px] max-w-[30px] object-contain"
                      />
                    </span>
                    <h3 className="font-['Arimo'] text-[20px] font-bold leading-7 text-white sm:text-[22px] sm:leading-8 xl:text-[24px]">
                      {service.title}
                    </h3>
                  </div>
                  <span className="shrink-0 pt-1 font-['Arimo'] text-[12px] font-bold leading-4 text-[#00c9a7]">
                    {service.number ?? String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {service.eyebrow && (
                  <p className="mb-3 font-['Inter'] text-[10px] font-bold uppercase tracking-[0.06em] text-[#00c9a7]">
                    {service.eyebrow}
                  </p>
                )}

                <div className="flex flex-col gap-[14px] text-[14px] leading-6 text-[#d1d5db] sm:text-[15px] xl:text-[16px]">
                  {service.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {service.linkLabel && (
                <Link
                  to={service.href}
                  className="mt-8 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[12px] bg-white/[0.05] px-5 py-3 font-['Arimo'] text-[13px] font-bold leading-5 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00c9a7] sm:text-[14px]"
                >
                  <span>{service.linkLabel}</span>
                  <img
                    src={cardArrow}
                    alt=""
                    aria-hidden="true"
                    width="10.5"
                    height="9"
                    className="shrink-0"
                  />
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServiceCards;
