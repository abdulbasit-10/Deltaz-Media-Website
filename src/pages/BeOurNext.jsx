import BeOurNextHero from "../components/be-our-next/BeOurNextHero";
import BeOurNextStory from "../components/be-our-next/BeOurNextStory";
import BeOurNextConversation from "../components/be-our-next/BeOurNextConversation";
import BeOurNextDistribution from "../components/be-our-next/BeOurNextDistribution";
import BeOurNextGuests from "../components/be-our-next/BeOurNextGuests";
import PersonalBrandEquity from "../components/be-our-next/PersonalBrandEquity";
import CTACard from "../components/common/CTACard";

function BeOurNext() {
  return (
    <>
      <BeOurNextHero />
      <BeOurNextStory />
      <BeOurNextConversation />
      <BeOurNextDistribution />
      <BeOurNextGuests />
      <PersonalBrandEquity />
      <CTACard
      id="seo-cta"
      heading="Ready to Tell Your Story?"
      subheading="Be Our Next Guest."
      paragraphs={["If you've built something, learned something, challenged the status quo, or have a perspective worth sharing, we'd love to hear from you. Step in front of the camera. Bring your story. We'll handle the rest."]}
      buttons={[{ label: " APPLY TO BE OUR NEXT GUEST", href: "/contact" }]}
      afterParagraphs={["Podcast • Videography • Personal Branding",
        "Deltaz Media",
        "Conversations worth having. Stories worth sharing. Content worth remembering."
      ]}
      headingSize="text-[22px] sm:text-[46px]"
      paragraphSize="text-sm sm:text-base"
    />
    </>
  );
}

export default BeOurNext;
