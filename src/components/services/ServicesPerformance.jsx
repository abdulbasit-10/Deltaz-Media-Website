import { Link } from "react-router-dom";

import backgroundImage from "../../assets/services-performance-background.png";
import leadIcon from "../../assets/services-performance-lead-icon.svg";
import chartIcon from "../../assets/services-performance-chart-icon.svg";
import arrowIcon from "../../assets/services-performance-arrow.svg";
import megaphoneIcon from "../../assets/services-performance-megaphone.svg";
import checkIcon from "../../assets/services-performance-check.svg";

const services = [
  {
    title: "Lead Generation",
    label: "Create Demand",
    icon: leadIcon,
    description:
      "We help create systems that turn interest into real conversations.",
    supportingText:
      "Depending on your business and audience, that can include:",
    features: [
      "LinkedIn Lead Generation",
      "Cold Outreach Systems",
      "Meta Lead Generation",
      "Landing Pages",
      "Growth Funnels",
      "Lead Nurturing Strategy",
    ],
    button: "Explore Lead Gen",
    href: "/services/lead-generation",
  },
  {
    title: "Performance Marketing",
    label: "Create Demand",
    icon: chartIcon,
    description: "Every campaign should have a clear job.",
    supportingText:
      "We use Meta and Google advertising to build campaigns around the outcomes your business actually cares about.",
    button: "Explore Performance Marketing",
    href: "/services/performance-marketing",
  },
  {
    title: "Social Media Marketing",
    label: "Stay Relevant",
    icon: megaphoneIcon,
    description:
      "From strategy and creative direction to content creation, video, design, account management, community engagement, and reporting, we help make sure your social presence is doing more than filling empty spaces on your content calendar.",
    button: "Explore Social Media Marketing",
    href: "/services/social-media-marketing",
  },
];

function ServicesPerformance() {
  return (
    <section
      id="services-demand"
      aria-labelledby="demand-heading"
      className="relative isolate overflow-hidden border-t border-[#00bfaf33] bg-[#032b2b] px-5 pb-16 pt-16 font-['Plus_Jakarta_Sans'] text-white sm:px-8 sm:pb-20 sm:pt-20 lg:px-20 lg:pb-[128px] lg:pt-[129px]"
      style={{
        backgroundImage:
          "linear-gradient(90deg,rgba(0,191,175,.04) 2.7778%,rgba(0,191,175,0) 2.7778%),linear-gradient(180deg,rgba(0,191,175,.04) 2.7778%,rgba(0,191,175,0) 2.7778%),linear-gradient(90deg,#032b2b 0%,#032b2b 100%)",
      }}
    >
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_30%,rgba(8,230,207,0.12),transparent_58%)]"
      />

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col items-center gap-10 sm:gap-12 lg:gap-16">
        <h2
          id="demand-heading"
          className="text-center font-['Manrope'] text-[30px] font-extrabold leading-tight tracking-[-0.035em] sm:text-[38px] lg:text-[48px] lg:leading-[48px]"
        >
          Create Demand. Stay Relevant.
        </h2>

        <div className="grid w-full gap-5 lg:grid-cols-2 lg:gap-[52px]">
          <SummaryCard
            label="Create Demand."
            title="Attention Is Useful For Better Business Opportunities."
            points={[
              "Getting people to see your business is one thing.",
              "Giving the right people a reason to take the next step is another.",
              "We build lead generation and paid marketing strategies designed to connect your business with people who are most likely to become customers—not just another number on your analytics dashboard.",
            ]}
          />
          <SummaryCard
            label="Stay Relevant."
            title="Give People a Reason to Pay Attention To Your Social Media"
            points={[
              "Being active on social media isn't the same as building a presence.",
              "If your content isn't helping people understand your business, remember your brand, or trust what you do, then posting more won't necessarily solve the problem.",
              "We help businesses build social media strategies that connect content with a bigger objective.",
            ]}
          />
        </div>

        <div className="grid w-full gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SummaryCard({ label, title, points }) {
  return (
    <article className="flex min-h-[220px] flex-col justify-center gap-[10px] rounded-[12px] border border-[#00bfaf33] bg-white/[0.15] p-5 backdrop-blur-[8px] sm:p-6 lg:h-[296px]">
      <p className="font-['Manrope'] text-[13px] font-extrabold leading-5 text-[#08e6cf] sm:text-[14px]">
        {label}
      </p>
      <h3 className="font-['Manrope'] text-[22px] font-extrabold leading-[1.25] tracking-[-0.035em] sm:text-[26px] lg:text-[28px] lg:leading-[35px]">
        {title}
      </h3>
      <ul className="ml-[21px] list-disc space-y-1 font-['Manrope'] text-[12px] font-medium leading-[1.55] tracking-[-0.007em] text-[#d1d5db] sm:text-[13px] sm:leading-[22px] lg:text-[14px]">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
}

function ServiceCard({ service }) {
  return (
    <article className="flex min-w-0 flex-col justify-between rounded-[24px] border border-[#00bfaf33] bg-[linear-gradient(180deg,rgba(5,72,74,0.3)_0%,rgba(12,171,176,0.3)_100%)] p-6 backdrop-blur-[8px] sm:p-7 lg:h-[528px] lg:p-[33px]">
      <div className="pb-6 lg:pb-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-[16px] border border-[#08e6cf4d] bg-[#08e6cf26]">
          <img src={service.icon} alt="" aria-hidden="true" />
        </span>

        <p className="mt-4 font-['Inter'] text-[11px] font-bold uppercase leading-4 tracking-[0.1em] text-[#08e6cf] sm:text-[12px]">
          {service.label}
        </p>

        <h3 className="mt-2 font-['Manrope'] text-[21px] font-bold leading-[1.35] text-white sm:text-[22px] lg:text-[24px] lg:leading-8">
          {service.title}
        </h3>

        <p className="mt-3 font-['Manrope'] text-[13px] leading-5 text-[#d1d5db] sm:text-[14px]">
          {service.description}
        </p>

        {service.supportingText && (
          <p className="mt-3 font-['Manrope'] text-[13px] font-semibold leading-5 text-[#d1d5db] sm:text-[14px]">
            {service.supportingText}
          </p>
        )}

        {service.features && (
          <ul className="mt-2 flex flex-col gap-[7px]">
            {service.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 font-['Inter'] text-[11px] leading-4 text-[#d1d5db] sm:text-[12px]"
              >
                <img
                  src={checkIcon}
                  alt=""
                  aria-hidden="true"
                />
                {feature}
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link
        to={service.href}
        className="group flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[12px] border border-[#08e6cf4d] bg-[#05484a] px-4 py-[15px] font-['Outfit'] text-[10px] font-bold uppercase tracking-[0.05em] !text-white transition-colors duration-200 hover:bg-[#076063] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08e6cf] sm:text-[11px] lg:text-[12px]"
      >
        <span>{service.button}</span>
        <img
          src={arrowIcon}
          alt=""
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </Link>
    </article>
  );
}

export default ServicesPerformance;
