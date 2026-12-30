import WhoWeHelpHero from "../components/who-we-help/WhoWeHelpHero";
import WhoWeHelpAudience from "../components/who-we-help/WhoWeHelpAudience";
import CTACard from "../components/common/CTACard";

function WhoWeHelp() {
  return (
    <>
      <WhoWeHelpHero />
      <WhoWeHelpAudience />
      <CTACard
      id="who-we-help-cta"
      heading="Let's Discuss Your Business Goals."
      // subheading="That's okay. Most great conversations start there."
      paragraphs={[
        "Whether you're launching, expanding, or improving your existing marketing, Deltaz Media can help identify the services that suit your requirements.",
      ]}
      buttons={[
        { label: "Talk to Our Team", href: "/contact" },
        // { label: "Explore Our Services", href: "/services" },
      ]}
          headingSize="text-[22px] sm:text-[48px]"
          paragraphSize="text-sm sm:text-base"
    />
        </>
  );
}

export default WhoWeHelp;
