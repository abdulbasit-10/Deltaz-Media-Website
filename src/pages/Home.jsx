import Hero from "../components/home/Hero";
import OurProblem from "../components/home/OurProblem";
import OurSolution from "../components/home/OurSolution";
import Services from "../components/home/Services";
import StrategySection from "../components/home/StrategySection";
import HowWeWork from "../components/home/HowWeWork";
import SuccessStories1 from "../components/home/SuccessStories1";
import TargetAudiences from "../components/home/TargetAudiences";
import TrustedBrands from "../components/home/TrustedBrands";
import LatestInsights from "../components/home/LatestInsights";
import LastCard from "../components/home/LastCard";
import CTACard from "../components/common/CTACard";
function Home() {
  return (
    <>
      <Hero />
      <OurProblem />
      <OurSolution />
      <Services />
      <StrategySection />
      <HowWeWork />
      <TrustedBrands />
      <SuccessStories1 />
      <TargetAudiences />
      <LatestInsights />
      {/* <LastCard /> */}

      <CTACard
      id="contact"
      heading="Your Next Growth Opportunity Could Be Closer Than You Think."
      subheading="You may already have the right product."
      paragraphs={["The question is whether your marketing is helping the right people find you, trust you, and choose you."]}
      buttons={[{ label: "Book Your Growth Strategy Call", href: "/contact" }]}
    />
    </>
  );
}

export default Home;
