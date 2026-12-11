import startupImage from "../../assets/audience-startups.jpg";
import smeImage from "../../assets/audience-smes.jpg";
import founderImage from "../../assets/audience-founders.jpg";
import internationalImage from "../../assets/audience-international.jpg";

const audiences = [
  {
    name: "Startups",
    description:
      "Get the right strategy to build visibility, attract customers, and create momentum without wasting resources on disconnected marketing.",
    image: startupImage,
    imageAlt: "Startup founder working at a laptop in a collaborative office",
    featured: true,
    mirrored: true,
  },
  {
    name: "SMEs",
    description:
      "Create a more structured approach to visibility, demand generation, and sustainable growth.",
    image: smeImage,
    imageAlt: "Small business owner using a laptop",
    mirrored: true,
    crop: true,
  },
  {
    name: "CEOs & Founders",
    description:
      "Build authority, strengthen their presence, and turn thought leadership into opportunity.",
    image: founderImage,
    imageAlt: "Founders discussing strategy around a meeting table",
    descriptionSize: "text-sm",
  },
  {
    name: "International Businesses",
    description:
      "Build authority, strengthen their presence, and turn thought leadership into opportunity.",
    image: internationalImage,
    imageAlt: "International business team meeting in a conference room",
    titleLeading: "leading-[28px]",
  },
];

function TargetAudiences() {
  return (
    <section
      id="target-audiences"
      aria-labelledby="target-audiences-heading"
      className="bg-audiences-background px-6 py-[clamp(48px,5.56vw,80px)] sm:px-8 lg:px-[clamp(48px,5.56vw,80px)]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7 sm:gap-8">
        <h2
          id="target-audiences-heading"
          className="max-w-[615px] font-['Plus_Jakarta_Sans'] text-[clamp(1.75rem,2.64vw,2.375rem)] font-extrabold leading-[1.45] tracking-[-1.5px] text-audiences-heading"
        >
          BUILT FOR BUSINESSES WITH
          <br />
          SOMEWHERE TO GO.
        </h2>

        <div className="grid grid-cols-1 gap-x-[clamp(14px,1.25vw,18px)] gap-y-[clamp(20px,1.81vw,26px)] sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((audience) => (
            <article
              key={audience.name}
              className={`flex min-w-0 flex-col self-stretch rounded-[12px] p-[clamp(16px,1.67vw,24px)] ${
                audience.featured
                  ? "bg-audiences-featured shadow-[0_0_25px_#032c3166]"
                  : "border border-audiences-card-border bg-audiences-card"
              }`}
            >
              <div className="relative aspect-[257/145] w-full shrink-0 overflow-hidden rounded-[20px]">
                <img
                  src={audience.image}
                  alt={audience.imageAlt}
                  loading="lazy"
                  className={`absolute block object-cover ${
                    audience.crop
                      ? "left-0 top-[-29.23%] h-[133.08%] w-full max-w-none"
                      : "inset-0 h-full w-full"
                  } ${audience.mirrored ? "scale-x-[-1]" : ""}`}
                />
              </div>

              <div className="mt-[clamp(12px,1.25vw,18px)] flex flex-col gap-[clamp(6px,0.56vw,8px)]">
                <h3
                  className={`font-['Plus_Jakarta_Sans'] text-[clamp(1rem,1.53vw,1.375rem)] font-bold leading-[1.36] ${
                    audience.titleLeading ?? ""
                  } ${
                    audience.featured
                      ? "text-white"
                      : "text-audiences-heading"
                  }`}
                >
                  {audience.name}
                </h3>
                <p
                  className={`font-['Plus_Jakarta_Sans'] text-[clamp(0.5625rem,0.84vw,0.75rem)] font-normal leading-[1.67] ${
                    audience.descriptionSize ?? ""
                  } ${
                    audience.featured
                      ? "text-audiences-featured-copy"
                      : "text-audiences-copy"
                  }`}
                >
                  {audience.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TargetAudiences;
