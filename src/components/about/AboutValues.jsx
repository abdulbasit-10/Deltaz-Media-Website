const services = [
  {
    title: "Digital Marketing & Growth Strategy",
    icon: "growth",
    featured: true,
  },
  { title: "Search Engine Optimization (SEO)", icon: "search" },
  { title: "Social Media Management", icon: "social" },
  { title: "Content Marketing & Brand Storytelling", icon: "content" },
  { title: "Paid Advertising & Lead Generation", icon: "person" },
  { title: "Website Design & Development", icon: "code" },
  { title: "Creative & Digital Solutions", icon: "creative", centered: true },
];

function ServiceIcon({ type }) {
  const paths = {
    growth: (
      <>
        <path d="M4 17.5 9 12l3.2 3.2L20 7.5" />
        <path d="M15.5 7.5H20V12" />
        <path d="M4 20h16" />
        <path d="M5 18v-3m5 3v-6m5 6v-4m5 4V9" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.5 15.5 5 5" />
        <path d="m7.8 11 1.8-2 2 2 2.2-2.8" />
      </>
    ),
    social: (
      <>
        <path d="m12 3 2.3 2.1 3.1-.2.8 3 2.5 1.8-1.3 2.8.8 3-2.8 1.4-1.3 2.8-3-.8-3 .8-1.3-2.8L6 15.5l.8-3-1.3-2.8L8 7.9l.8-3 3.2.2L12 3Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    content: (
      <>
        <path d="M6 3.5h9l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
        <path d="M14.5 3.5V8H19" />
        <path d="M8 11h7m-7 3h7m-7 3h4" />
        <circle cx="17.5" cy="17.5" r="2.5" />
        <path d="m19.3 19.3 1.7 1.7" />
      </>
    ),
    person: (
      <>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5 20a7 7 0 0 1 14 0H5Z" />
      </>
    ),
    code: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m9 10-2 2 2 2m6-4 2 2-2 2m-2.5-5-1 6" />
      </>
    ),
    creative: (
      <>
        <path d="m10 3 1.7 5.3L17 10l-5.3 1.7L10 17l-1.7-5.3L3 10l5.3-1.7L10 3Z" />
        <path d="m18 14 .9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9L18 14Z" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="h-[21px] w-[21px]"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[type]}
    </svg>
  );
}

function AboutValues() {
  return (
    <section
      id="who-we-help"
      aria-labelledby="values-heading"
      className="
        relative isolate overflow-hidden border-t border-[#26b7c5]
        bg-[#eff8f8] px-5 py-12 font-['Outfit'] text-[#062d30]
        sm:px-8 sm:py-14
        lg:min-h-[1180px] lg:px-20 lg:py-20
      "
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgba(196,244,246,0.65)_0%,transparent_32%),radial-gradient(ellipse_at_0%_100%,rgba(196,244,246,0.5)_0%,transparent_30%)]"
      />

      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7 lg:min-h-[1009px]">
        <header>
          <p className="flex items-center gap-2 text-[12px] font-medium uppercase leading-4 tracking-[0.04em] text-[#13777c]">
            <span aria-hidden="true" className="h-px w-[22px] bg-[#348c90]" />
            What We Do
            <span aria-hidden="true" className="h-px w-[22px] bg-[#348c90]" />
          </p>

          <h2
            id="values-heading"
            className="
              mt-2 max-w-[850px] font-['Manrope'] text-[32px] font-extrabold
              leading-[1.08] tracking-[-0.045em]
              sm:text-[40px] lg:text-[42px]
            "
          >
            Everything Your Digital Presence
            <br className="hidden sm:block" /> Needs to Move Forward.
          </h2>

          <p className="mt-3 text-[15px] leading-6 text-[#56666a]">
            We combine the right expertise to help businesses grow through:
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {services.map((service) => (
            <article
              key={service.title}
              className={`
                flex min-h-[200px] flex-col justify-between rounded-[8px]
                p-6 sm:min-h-[220px] lg:h-[230px]
                ${
                  service.featured
                    ? "bg-[#032f32] text-white"
                    : "bg-white text-[#12383b]"
                }
                ${service.centered ? "sm:col-span-2 lg:col-start-2 lg:col-end-3" : ""}
              `}
            >
              <span
                className={`
                  flex h-[56px] w-[56px] items-center justify-center
                  rounded-[16px] border
                  ${
                    service.featured
                      ? "border-[#08777b] bg-[#04383c] text-white"
                      : "border-transparent bg-[#00383c] text-white"
                  }
                `}
              >
                <ServiceIcon type={service.icon} />
              </span>

              <h3 className="max-w-[330px] text-[20px] font-semibold leading-[1.18] tracking-[-0.015em] sm:text-[28px] ">
                {service.title}
              </h3>
            </article>
          ))}
        </div>

        <p className="mt-1 text-center text-[20px] font-semibold leading-6 text-[#48575a]">
          Every solution is built around your business goals, not a one-size-fits-all package.
        </p>
      </div>
    </section>
  );
}

export default AboutValues;
