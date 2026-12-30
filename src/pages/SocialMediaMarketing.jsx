import SubpageHero from "../components/services/SubpageHero";
import socialMediaHeroLeft from "../assets/social-media-hero-phone-left.png";
import socialMediaHeroRight from "../assets/social-media-hero-phone-right.png";
import SocialMediaApproach from "../components/social-media-marketing/SocialMediaApproach";
import SocialMediaStrategy from "../components/social-media-marketing/SocialMediaStrategy";
import SocialMediaPlatforms from "../components/social-media-marketing/SocialMediaPlatforms";
import SocialMediaContent from "../components/social-media-marketing/SocialMediaContent";
import SocialMediaCommunity from "../components/social-media-marketing/SocialMediaCommunity";
import SocialMediaProcess from "../components/social-media-marketing/SocialMediaProcess";
import SocialMediaMeasurement from "../components/social-media-marketing/SocialMediaMeasurement";
import SocialMediaCTA from "../components/social-media-marketing/SocialMediaCTA";

import ServiceApproach from "../components/services/ServiceApproach";
import contentApproachImage from "../assets/image4.png";
import ServiceCards from "../components/services/ServiceCards";
import { socialMediaMarketingServiceCards } from "../data/serviceCardSections";

function SocialMediaMarketing() { 
    return <>
    <SubpageHero
      breadcrumb="Our Services / Social Media Marketing"
      eyebrow="Social Media Marketing Services in DUBAI"
      heading="Build a Professional Presence"
      highlightedText="That Represent Your Business."
      paragraphs={[
        "Social media influences how people discover businesses, understand their services, and interact with brands. A well-managed presence helps maintain consistent communication, reach relevant audiences, and support wider marketing activities.",
        "At Deltaz Media, we provide social media marketing services in Dubai and across the UAE, covering strategy, content creation, account management, community engagement, and performance reporting.",
        "Our approach is based on your business objectives, audience, and the platforms most relevant to your market.",
      ]}
      ctaText="Discuss Your Social Media Requirements"
      image={socialMediaHeroLeft}
      secondaryImage={socialMediaHeroRight}
      visualVariant="dual"
      imageAlt="Social media marketing mobile phone imagery"
      visualLabel="Be Seen."
      visualLabelSecondary="Be Followed."
      headingId="social-media-hero-heading"
    />
    {/* <SocialMediaApproach /> */}
          <ServiceApproach
      id="content-approach"
      heading={
        <>
           Social Media Marketing  <br className="hidden sm:block" />
With a
          <span className="text-[#0ea4af]"> Clear Direction</span>
        </>
      }
      paragraphs={[
        "A consistent social media presence requires more than a regular publishing schedule. Content, messaging, platform selection, and audience engagement need to reflect the business behind the brand.",
        "We develop social media strategies based on audience research, competitor activity, brand positioning, and marketing priorities.",
      ]}
      highlight="Our work connects social media with your wider content marketing and digital strategy to maintain consistent messaging across relevant channels."
      image={contentApproachImage}
      imageAlt="Content strategists reviewing marketing performance charts"
      imageClassName="left-[-29.93%] top-0 h-full w-[149.08%] max-w-none object-cover"
    />
    <ServiceCards {...socialMediaMarketingServiceCards} />
    <SocialMediaStrategy />
    <SocialMediaPlatforms />
    <SocialMediaContent />
    <SocialMediaCommunity />
    <SocialMediaProcess />
    <SocialMediaMeasurement />
    <SocialMediaCTA />
    </>; }
export default SocialMediaMarketing;
