import teamImage from "../assets/hero small.png";
import Image3 from "../assets/image3.jpg";
import arrowIcon from "../assets/meteor-icons_arrow-up-right (white).png";

// import dubaiImage from "../assets/dubai.jpg";
const benefits = [
  "Stronger digital presence",
  "More qualified leads",
  "Better content",
  "Complete marketing strategy",
];

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5 text-[#3fd0c9]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 8.5l3 3 6-6.5" />
    </svg>
  );
}



const services = [
  "SEO & Organic Growth",
  "Lead Generation",
  "Meta & Google Ads",
  "Social Media Marketing",
  "Content Marketing",
  "Personal Branding & Thought Leadership",
  "Web & App Development",
  "Agency / White-Label Partnership",
  "Something else",
];

const labelClass =
  "font-['Plus_Jakarta_Sans'] text-[12px] font-semibold uppercase tracking-[0.04em] text-white mb-2";

const fieldClass =
  "w-full rounded-xl border-2 border-[#FFFFFF1F] bg-[#013134] px-4 py-3 font-['Plus_Jakarta_Sans'] text-[13px] text-white placeholder:text-[#64748B] placeholder:text-[14px] focus:border-[#17c3a2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17c3a2]/40";

function Required() {
  return (
    <span aria-hidden="true" className="text-[#17c3a2]">
      *
    </span>
  );
}

function handleSubmit(event) {
  event.preventDefault();
  // TODO: send the form data to your backend or email service
}


function Contact() {
  return (
   <>
    <section
      aria-labelledby="contact-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#032C31_0%,#043a40_100%)] px-5 py-14 font-['Plus_Jakarta_Sans'] text-white sm:px-8 sm:py-16 lg:min-h-[660px] lg:px-28 lg:py-[72px]"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 -z-10 h-[420px] w-[420px] rounded-full bg-[#087F89]/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-12 top-10 -z-10 hidden h-[70px] w-[110px] opacity-60 lg:block [background-image:radial-gradient(#2a8c93_2px,transparent_2px)] [background-size:18px_18px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[36%] top-[22%] -z-10 hidden h-[60px] w-[60px] rounded-full bg-[#0b5a60]/60 lg:block"
      />

      <div className="mx-auto grid w-full max-w-[1218px] items-center gap-12 lg:min-h-[516px] lg:grid-cols-[minmax(0,596px)_minmax(0,480px)] lg:justify-between lg:gap-[72px]">
        {/* Left side */}
        <div className="flex flex-col gap-8 lg:max-w-[596px] lg:gap-[42px]">
          <div className="flex flex-col gap-3">
            <p className="font-['Inter'] text-[13px] font-semibold text-[#1fb8b3]">
              Let&apos;s talk about your business
            </p>
            <h1
              id="contact-heading"
              className="text-[clamp(2rem,3.34vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em]"
            >
              Tell Us Where You Want to Take Your{" "}
              <span className="text-[#1fb8b3]">Business</span>.
            </h1>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-sm leading-[1.65] text-[#b7c9cc] sm:text-base">
              Whether you need a stronger digital presence, more qualified
              leads, better content, or a complete marketing strategy, tell us
              what you&apos;re working towards.
            </p>
            <p className="text-sm font-bold leading-[1.6] text-white">
              We&apos;ll start with your business, understand what you need,
              and explore how Deltaz can help.
            </p>
          </div>

          <a
            href="mailto:hello@deltazmedia.com"
            className="group inline-flex min-h-[56px] items-center justify-center gap-3 self-start rounded-full bg-[#12a3ab] px-6 font-['Inter'] text-sm font-semibold text-white shadow-[0_8px_22px_rgba(18,163,171,0.35)] transition-colors hover:bg-[#0e8e95] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
          >
            <span>Book A Growth Strategy Call</span>
            <img
              src={arrowIcon}
              alt=""
              aria-hidden="true"
              className="h-4 w-4 object-contain transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </a>
        </div>

        {/* Right side */}
        <div className="relative mx-auto flex w-full max-w-[480px] flex-col gap-4 lg:block lg:h-[516px]">
          <div className="relative h-[320px] w-full overflow-hidden rounded-[28px] sm:h-[400px] lg:h-full">
            <img
              src={teamImage}
              alt="A team sharing ideas around a table"
              className="h-full w-full object-cover"
            />
          </div>

          <ul className="flex flex-col gap-3 lg:absolute lg:-left-11 lg:top-[159px] lg:w-[285px]">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex min-h-[54px] items-center gap-3 rounded-[12px] border border-[#1b5a60] bg-[#08343a]/90 px-4 py-3 font-['Inter'] text-[13px] font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.25)] backdrop-blur-sm"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#0d5a60]">
                  <CheckIcon />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>



<section
  aria-labelledby="enquiry-heading"
  className="w-full bg-[linear-gradient(180deg,#e8f4f3_0%,#b9cfd1_100%)] px-5 py-14 sm:px-8 sm:py-16 lg:px-20 lg:py-28"
>
  <div className="mx-auto grid w-full max-w-[1245px] gap-7 lg:grid-cols-[684fr_533fr]">
    {/* Form card */}
    <div className="flex flex-col rounded-[24px] border border-[#0f5a5f] bg-[#033b3f] px-6 py-9 shadow-[0_24px_50px_rgba(3,44,49,0.35)] sm:px-8 lg:px-[38px] lg:py-[45px]">
      <h2
        id="enquiry-heading"
        className="font-['Plus_Jakarta_Sans'] text-[clamp(1.75rem,2.5vw,2.25rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-white"
      >
        Tell Us About Your Project
      </h2>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-1 flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className={labelClass}>
              Name <Required />
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your Name"
              className={fieldClass}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className={labelClass}>
              Work Email <Required />
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Your email address"
              className={fieldClass}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="company" className={labelClass}>
            Company / Business Name <Required />
          </label>
          <input
            id="company"
            name="company"
            type="text"
            required
            autoComplete="organization"
            placeholder="Your company name"
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="service" className={labelClass}>
            What can we help you with? <Required />
          </label>
          <div className="relative">
            <select
              id="service"
              name="service"
              required
              defaultValue=""
              className={`${fieldClass} appearance-none pr-10 invalid:text-[#6f9a9f]`}
            >
              <option value="" disabled>
                Select a service
              </option>
              {services.map((service) => (
                <option key={service} value={service} className="text-[#032c31]">
                  {service}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9cc0c3]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3.5 6l4.5 4.5L12.5 6" />
            </svg>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <label htmlFor="message" className={labelClass}>
            Tell us about your project <Required />
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            placeholder="Briefly describe your goals, challenges, or requirements."
            className={`${fieldClass} min-h-[130px] flex-1 resize-none`}
          />
        </div>

        <button
          type="submit"
          className="mt-4 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-[12px] bg-[linear-gradient(95.33deg,#00A896_0%,#02C39A_100%)] cursor-pointer font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#032c31] shadow-[0_10px_24px_rgba(0,195,157,0.25)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17c3a2] motion-reduce:transition-none lg:mt-6"
        >
          <span className="text-lg font-bold">Send Enquiry</span>
          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-5 w-5" fill="currentColor">
            <path d="M15.2.8a.7.7 0 0 0-.75-.15L.9 5.9a.7.7 0 0 0 .05 1.3l4.6 1.8 1.8 4.6a.7.7 0 0 0 1.3.05L15.35 1.55A.7.7 0 0 0 15.2.8zM6.2 8.2l5.6-3.9-4.2 5.2-.7-.1-.7-1.2z" />
          </svg>
        </button>
      </form>
    </div>

    {/* Right column */}
    <div className="flex flex-col gap-7">
      {/* Contact details */}
      <div className=" rounded-[24px] border border-[#0f5a5f]/60 bg-[#032c31] px-6 py-8 shadow-[0_24px_50px_rgba(3,44,49,0.30)] sm:px-8 lg:px-[38px] lg:py-[50px]">
        <h2 className="font-['Plus_Jakarta_Sans'] text-[clamp(2rem,2.2vw,2.25rem)] font-extrabold leading-[1.5] tracking-[-0.01em] text-white">
          Prefer to Talk Directly?
        </h2>

        <ul className="mt-6 flex flex-col gap-4 ">
          <li className="flex items-center gap-3">
            <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[10px] border border-[#116066] bg-[#0a4a4e] text-[#17c3a2]">
              <svg aria-hidden="true" viewBox="0 0 20 20" className="h-6 w-6" fill="currentColor">
                <path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h13A1.5 1.5 0 0 1 18 5.5v.4l-8 5-8-5v-.4zm0 2.75V14.5A1.5 1.5 0 0 0 3.5 16h13a1.5 1.5 0 0 0 1.5-1.5V8.25l-7.47 4.67a1 1 0 0 1-1.06 0L2 8.25z" />
              </svg>
            </span>
            <div>
              <p className={labelClass}>Email</p>
              <a
                href="mailto:enquiry@deltazmedia.com"
                className="font-['Plus_Jakarta_Sans'] text-[14px] !text-[#64748B] "
              >
                enquiry@deltazmedia.com
              </a>
            </div>
          </li>

          <li className="flex items-center gap-3">
            <span className="flex h-[48px] w-[48px]  shrink-0 items-center justify-center rounded-[10px] border border-[#116066] bg-[#0a4a4e] text-[#17c3a2]">
              <svg aria-hidden="true" viewBox="0 0 20 20" className="h-6 w-6" fill="currentColor">
                <path d="M10 1.5a6 6 0 0 0-6 6c0 4.3 5.1 10.2 5.3 10.45a1 1 0 0 0 1.4 0C10.9 17.7 16 11.8 16 7.5a6 6 0 0 0-6-6zm0 8.25a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5z" />
              </svg>
            </span>
            <div>
              <p className={labelClass}>Location</p>
              <p className="font-['Plus_Jakarta_Sans'] text-xs text-[#64748B]">
                Dubai, United Arab Emirates
              </p>
            </div>
          </li>

          <li className="flex items-center gap-3">
            <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-xl border-2 border-[#02C39A4] bg-[#0a4a4e] text-[#17c3a2]">
              <svg aria-hidden="true" viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="10" cy="10" r="7.5" />
                <path d="M2.5 10h15M10 2.5c2.2 2.2 3.2 4.7 3.2 7.5s-1 5.3-3.2 7.5c-2.2-2.2-3.2-4.7-3.2-7.5s1-5.3 3.2-7.5z" />
              </svg>
            </span>
            <div >
              <p className={labelClass}>Serving</p>
             <p className="flex flex-wrap items-center gap-x-2 font-['Plus_Jakarta_Sans'] text-[13px] text-[#02C39A]">
                <span>UAE</span>
                <span aria-hidden="true">•</span>
                <span>UK</span>
                <span aria-hidden="true">•</span>
                <span>Pakistan</span>
                <span aria-hidden="true">•</span>
                <span>International</span>
              </p>
            </div>
          </li>
        </ul>
      </div>

      {/* Image card */}
      <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-[24px] shadow-[0_24px_50px_rgba(3,44,49,0.30)]">
        <img
          src={Image3}
          alt="Dubai skyline at sunset"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#032c31]/80 via-transparent to-transparent"
        />
       <a
  href="mailto:enquiry@deltazmedia.com"
  className="absolute bottom-12 left-5 inline-flex h-12 w-[333px] items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(96.79deg,rgba(0,168,150,0.5)_0%,rgba(2,195,154,0.5)_100%)] px-6 font-['Plus_Jakarta_Sans'] text-[14px] font-bold uppercase tracking-[0.04em] text-white backdrop-blur-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none sm:left-6"
>
          Book a Growth Strategy Call
          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <rect x="2" y="3" width="12" height="11" rx="2" />
            <path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" />
          </svg>
        </a>
        <p className="absolute bottom-5  left-5  text-[12px]  font-bold text-white sm:left-14">
          Deltaz Media at Dubai
        </p>
      </div>
    </div>
  </div>
</section>
   </>
  );
}

export default Contact;