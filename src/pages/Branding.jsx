import SubpageHero from "../components/services/SubpageHero";
import personalBrandImage from "../assets/personal-branding-hero.png";
import BrandingExperience from "../components/branding/brandingexperience";
import BrandingServices from "../components/branding/BrandingServices";
import BrandingThoughtLeadership from "../components/branding/BrandingThoughtLeadership";
import BrandingMethodology from "../components/branding/BrandingMethodology";
import BrandingWhy from "../components/branding/BrandingWhy";
import BrandingDeltaz from "../components/branding/BrandingDeltaz";
import BrandingCTA from "../components/branding/BrandingCTA";
import ServiceApproach from "../components/services/ServiceApproach";
import contentApproachImage from "../assets/image4.png";
import ServiceCards from "../components/services/ServiceCards";
import { personalBrandingServiceCards } from "../data/serviceCardSections";
function Branding() {
  return (
    <>
      <SubpageHero
        breadcrumb="Our Services / Personal Branding"
        eyebrow="Personal Branding Agency in DUBAI"
        heading="Build a Professional Presence"
        highlightedText="That Represent Your Business."
        paragraphs={[
          "Your professional reputation influences how clients, partners, and industry peers perceive you. A clear personal brand helps communicate your experience, establish credibility, and present your expertise to the right audience.",
          "At Deltaz Media, we provide personal branding services in Dubai for CEOs, founders, entrepreneurs, and executives. We combine brand positioning, LinkedIn management, thought leadership, and strategic content to develop a professional presence that supports your individual and business objectives.",
        ]}
        ctaText="Discuss Your Personal Brand"
        image={personalBrandImage}
        imageAlt="Professional personal branding podcast recording"
        visualLabel="Your Story,"
        visualLabelSecondary="Your Brand"
        visualStatus="Now Recording"
        headingId="personal-branding-hero-heading"
      />

      <ServiceApproach
      id="content-approach"
      heading={
        <>
         <span className="text-[#0ea4af]">Personal Branding</span>  Beyond 
          <br className="hidden sm:block" /> Social Media
        </>
      }
      paragraphs={[
        "Personal branding is more than maintaining an active LinkedIn profile or regularly publishing content. It involves how your experience, expertise, and professional identity are communicated across relevant platforms.",
        "We develop content strategies based on audience research, search behaviour, competitor insights, and business priorities. This helps establish consistent messaging and ensures content supports wider digital marketing efforts.",
      ]}
      highlight="Our focus is on creating useful, relevant content rather than increasing publishing volume without a clear objective."
      image={contentApproachImage}
      imageAlt="Content strategists reviewing marketing performance charts"
      imageClassName="left-[-29.93%] top-0 h-full w-[149.08%] max-w-none object-cover"
    />
      <ServiceCards {...personalBrandingServiceCards} />
      {/* <BrandingExperience /> */}
      <BrandingServices />
      <BrandingThoughtLeadership />
      <BrandingMethodology />
      <BrandingWhy />
      <BrandingDeltaz />
      <BrandingCTA />
    </>
  );
}

export default Branding;
