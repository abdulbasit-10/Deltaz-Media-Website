import { Link } from "react-router-dom";

import foundImage from "../../assets/services-be-found.jpg";
import demandImage from "../../assets/services-create-demand.jpg";
import relevantImage from "../../assets/services-stay-relevant.jpg";
import attentionImage from "../../assets/services-convert-attention.jpg";
import authorityImage from "../../assets/services-build-authority.jpg";
import linkArrow from "../../assets/services-link-arrow.svg";
import buttonArrow from "../../assets/services-button-arrow.svg";

const serviceRows = [
  [
    {
      title: "Be Found.",
      subtitle: "Be Where Your Customers Are Already Looking.",
      description:
        "Through SEO, Local SEO, and high-intent search campaigns, we help put your business in front of the people already looking for what you offer.",
      image: foundImage,
      imageAlt: "Search and analytics illustration",
      links: [{ label: "SEO & Organic Growth", href: "/services/seo" }],
      contentWidth: "lg:max-w-[290px]",
      heightClass: "lg:min-h-[580px]",
      gradient:
        "bg-[linear-gradient(100deg,var(--color-services-card-start)_21.844%,var(--color-services-card-end)_93.566%)]",
    },
    {
      title: "Create Demand.",
      subtitle: "Turn Attention Into Real Business Opportunities.",
      description:
        "We build campaigns, lead generation systems, funnels, and paid advertising strategies designed to attract the right audience and create meaningful opportunities for your business.",
      image: demandImage,
      imageAlt: "Lead generation and marketing analytics illustration",
      links: [
        { label: "Lead Generation", href: "/services" },
        { label: "Meta & Google Ads", href: "/services" },
      ],
      contentWidth: "lg:max-w-[333px]",
      heightClass: "lg:min-h-[575px]",
      gradient:
        "bg-[linear-gradient(102deg,var(--color-services-card-start)_6.8156%,var(--color-services-card-end)_88.922%)]",
    },
    {
      title: "Stay Relevant.",
      subtitle: "Give People a Reason to Pay Attention.",
      description:
        "From strategy and content creation to video, design, community management, and reporting, we turn social presence into something that supports your wider business goals.",
      image: relevantImage,
      imageAlt: "Social media marketing illustration",
      links: [
        {
          label: "Social Media Marketing",
          href: "/services/social-media-marketing",
        },
      ],
      contentWidth: "lg:max-w-[321px]",
      heightClass: "lg:min-h-[575px]",
      gradient:
        "bg-[linear-gradient(98deg,var(--color-services-card-start)_18.608%,var(--color-services-card-end)_88.798%)]",
    },
  ],
  [
    {
      title: "Convert Attention.",
      subtitle: "A Click Is Only the Beginning.",
      description:
        "We build websites, landing pages, e-commerce platforms, and digital products designed to support credibility, usability, and conversion.",
      image: attentionImage,
      imageAlt: "Website and e-commerce development illustration",
      links: [{ label: "Web & App Development", href: "/services" }],
      contentWidth: "w-full",
      heightClass: "lg:min-h-[547px]",
      gradient:
        "bg-[linear-gradient(98deg,var(--color-services-card-start)_31.624%,var(--color-services-card-end)_91.077%)]",
    },
    {
      title: "Build Authority.",
      subtitle: "Give People a Reason to Trust You Before You Ask Them to Buy.",
      description:
        "We help businesses, founders, and industry experts turn their knowledge, experience, and ideas into content that builds credibility, strengthens their position, and keeps them relevant in the conversations that matter.",
      image: authorityImage,
      imageAlt: "Content creation and thought leadership illustration",
      imagePosition: "object-[center_32%]",
      links: [
        { label: "Content Marketing", href: "/services/content-marketing" },
        {
          label: "Personal Branding & Thought Leadership",
          href: "/services/branding",
        },
      ],
      contentWidth: "w-full",
      // wide: true,
      heightClass: "lg:min-h-[547px]",
      gradient:
        "bg-[linear-gradient(106deg,var(--color-services-card-start)_6.0909%,var(--color-services-card-end)_69.566%)]",
    },
  ],
];

function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-services-section px-5 py-12 sm:px-8 sm:py-14 lg:px-[clamp(48px,5.56vw,80px)] lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 sm:gap-10 lg:gap-[58px]">
        <h2
          id="services-heading"
          className="max-w-[900px] font-['Plus_Jakarta_Sans'] text-[clamp(2rem,3.34vw,3rem)] font-extrabold uppercase leading-[1.25] tracking-[-0.025em] text-services-heading"
        >
          What Does Your Business
          <br />
          Need Right Now?
        </h2>

        <div className="flex flex-col gap-6 lg:gap-[38px]">
          {serviceRows.map((row, rowIndex) => (
            
            <div
              key={rowIndex}
              className={
                rowIndex === 0
                  ? "grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-[25px]"
                  : "grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_2fr] lg:grid-cols-[minmax(0,1fr)_2fr] lg:gap-[25px]"
              }
            >
              {row.map((service) => (
                <ServiceCard key={service.title} service={service} />
              ))}
            </div>
          ))}
        </div>

        <Link
          to="/services"
          className="group mx-auto inline-flex items-center gap-[10px] rounded-full bg-services-button px-[25px] py-[14px] font-['Plus_Jakarta_Sans'] text-base font-medium text-white shadow-[0_0_25px_#24545a66] transition-colors hover:bg-[#0a7078] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-services-link motion-reduce:transition-none"
        >
          <span>Explore All Services</span>
          <img
            src={buttonArrow}
            alt=""
            aria-hidden="true"
            className="block h-6 w-6 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
          />
        </Link>
      </div>
    </section>
  );
}
// {console.log(serviceRows.map((r) => r.length))}
function ServiceCard({ service }) {
  return (
    <article
  className={`flex min-w-0 flex-col rounded-[12px] p-5 shadow-[0_0_20px_#032c31b3] sm:p-6 lg:p-[28px] ${service.heightClass} ${service.gradient}`}
>
      <img
        src={service.image}
        alt={service.imageAlt}
        loading="lazy"
        className={`block aspect-[  353/217] w-full shrink-0 rounded-[24px] object-cover ${service.imagePosition ?? "object-center"}`}
      />

      <div
        className={`mt-[18px] flex flex-col gap-[18px] ${service.contentWidth}`}
      >
        <div className="flex flex-col gap-[14px]">
          <h3 className="font-['Inter'] text-[28px] font-bold leading-[35px] text-white">
            {service.title}
          </h3>
          <p className="font-['Plus_Jakarta_Sans'] text-lg font-semibold leading-[25px] text-services-accent">
            {service.subtitle}
          </p>
          <p className="font-['Plus_Jakarta_Sans'] text-sm font-normal leading-5 tracking-[0.4px] text-services-copy">
            {service.description}
          </p>
        </div>

        <div className="flex flex-col items-start gap-1">
          {service.links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="group/link inline-flex items-center gap-[10px] rounded-full font-['Inter'] text-base font-medium leading-normal text-services-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-services-accent"
            >
              <span>{link.label}</span>
              <img
                src={linkArrow}
                alt=""
                aria-hidden="true"
                className="block h-6 w-6 shrink-0 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none"
              />
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}

export default Services;
