import AboutHero from "../components/about/AboutHero";
import AboutApproach from "../components/about/AboutApproach";
import AboutStory from "../components/about/AboutStory";
import AboutValues from "../components/about/AboutValues";
import Whychoose from "../components/about/Whychoose";
import UaeMarket from "../components/about/UaeMarket";
import CTACard from "../components/common/CTACard";
function About() {
  return (
    <>
      <AboutHero />
      <AboutApproach />
      <AboutStory />
      <AboutValues />
      <Whychoose />
      <UaeMarket />
      <CTACard
        id="services-cta"
        heading="Let's Build a More Focused Content Strategy."
        // subheading="That's okay."
        paragraphs={["Whether you're launching, growing, or ready to take your digital presence to the next level, we're here to help turn your ambitions into action."]}
        buttons={[
          { label: "Book Your Free Audit", href: "/contact" },
          { label: "See What We've Achieved", href: "/#success-stories" },
        ]}
          headingSize="text-[22px] sm:text-[36px]"
          paragraphSize="text-sm sm:text-base"
      />
    </>
  );
}

export default About;
