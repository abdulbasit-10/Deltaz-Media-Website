import devflowLogo from "../../assets/partner-devflow.png";
import hubspotLogo from "../../assets/partner-hubspot.png";
import metaLogo from "../../assets/partner-meta.png";
import partnerDots from "../../assets/partner-dots.svg";
import godaddyLogo from "../../assets/partner-godaddy.svg";
import shahnoorLogo from "../../assets/partner-shahnoor.svg";
import encovaLogo from "../../assets/partner-encova.svg";

const partners = [
  { name: "Devflow", image: devflowLogo, type: "devflow" },
  { name: "GoDaddy", image: godaddyLogo, type: "godaddy" },
  { name: "Shahnoor", image: shahnoorLogo, type: "shahnoor" },
  { name: "Encova Solution", image: encovaLogo, type: "encova" },
  { name: "HubSpot", image: hubspotLogo, type: "hubspot" },
  { name: "Meta", image: metaLogo, type: "meta" },
  { name: "HubSpot", image: hubspotLogo, type: "hubspot" },
];

function TrustedBrands() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="relative isolate flex min-h-[580px] w-full flex-col items-center justify-center gap-[50px] overflow-hidden border-b border-partners-border bg-white py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[350px] -top-[281px] z-0 size-[600px] rounded-full bg-[radial-gradient(circle,rgba(41,205,211,0.18)_0%,transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[min(79vw,1138px)] top-[272px] z-0 size-[600px] rounded-full bg-[radial-gradient(circle,rgba(41,205,211,0.18)_0%,transparent_68%)]"
      />

      <div className="relative z-10 flex w-full max-w-[769px] flex-col items-center gap-6 px-5 text-center sm:px-8">
        <div className="flex items-center gap-2 font-['Inter'] text-[17px] font-medium capitalize leading-normal text-partners-primary">
          <img
            src={partnerDots}
            alt=""
            aria-hidden="true"
            className="block h-[23.203px] w-[44.5px] shrink-0"
          />
          <span>Our Partners</span>
        </div>

        <h2
          id="partners-heading"
          className="flex flex-col items-center font-['Plus_Jakarta_Sans'] text-[clamp(2rem,3.34vw,3rem)] font-extrabold leading-[1.25] tracking-[-2px] text-partners-heading"
        >
          <span>Trusted by Leading That</span>
          <span className="flex flex-wrap justify-center gap-1">
            <span className="font-bold">Drive Digital</span>
            <span className="bg-gradient-to-b from-partners-gradient-start to-partners-gradient-end bg-clip-text text-transparent">
              Brands
            </span>
          </span>
        </h2>

        <p className="flex min-h-[44px] items-center justify-center font-['Plus_Jakarta_Sans'] text-base font-normal leading-normal text-partners-copy">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      <div className="relative z-10 w-full overflow-hidden">
        <div className="partners-marquee flex w-max items-center">
          <PartnerGroup />
          <PartnerGroup ariaHidden />
        </div>
      </div>
    </section>
  );
}

function PartnerGroup({ ariaHidden = false }) {
  return (
    <ul
      aria-hidden={ariaHidden || undefined}
      className="flex w-max shrink-0 list-none items-center gap-[10px] pl-[max(0px,calc((100vw-1440px)/2+214px))] pr-[10px]"
    >
      {partners.map((partner, index) => (
        <li
          key={`${partner.name}-${index}`}
          className="flex h-[94px] shrink-0 items-center justify-center rounded-[10px] border border-partners-card-border bg-white px-8 py-4"
        >
          <PartnerLogo partner={partner} />
        </li>
      ))}
    </ul>
  );
}

function PartnerLogo({ partner }) {
  if (partner.type === "devflow") {
    return (
      <div className="relative h-[61.895px] w-[124.727px] shrink-0 overflow-hidden">
        <img
          src={partner.image}
          alt=""
          aria-hidden="true"
          className="absolute left-[0.47%] top-[-219.9%] block h-[361.62%] w-[99.39%] max-w-none"
        />
      </div>
    );
  }

  if (partner.type === "hubspot") {
    return (
      <div className="relative h-[61px] w-[160.818px] shrink-0 overflow-hidden">
        <img
          src={partner.image}
          alt=""
          aria-hidden="true"
          className="absolute left-[-9.36%] top-[-29.87%] block h-[171.43%] w-[115.76%] max-w-none"
        />
      </div>
    );
  }

  if (partner.type === "meta") {
    return (
      <img
        src={partner.image}
        alt=""
        aria-hidden="true"
        className="block h-[61px] w-[127.349px] shrink-0 object-cover"
      />
    );
  }

  return (
    <div
      className={`flex h-[45px] shrink-0 items-center justify-center overflow-hidden ${
        partner.type === "encova" ? "w-[119.011px]" : "w-[179.195px]"
      }`}
    >
      <img
        src={partner.image}
        alt=""
        aria-hidden="true"
        className="block max-h-full max-w-full shrink-0"
      />
    </div>
  );
}

export default TrustedBrands;
