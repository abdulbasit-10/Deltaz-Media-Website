import SubpageHero from "../components/services/SubpageHero";
import contentHeroImage from "../assets/content-hero-shape.jpg";
import ServiceApproach from "../components/services/ServiceApproach";
import contentApproachImage from "../assets/content-approach-image.jpg";
import ServiceCards from "../components/services/ServiceCards";
import ContentResearch from "../components/content-marketing/ContentResearch";
import ContentMethodology from "../components/content-marketing/ContentMethodology";
import ContentPerformance from "../components/content-marketing/ContentPerformance";
import ContentAdvantage from "../components/content-marketing/ContentAdvantage";
import ContentCTA from "../components/content-marketing/ContentCTA";
import FAQSection from "../components/services/FAQSection";
import { contentMarketingServiceCards } from "../data/serviceCardSections";
// import HowWeWork from "../components/home/HowWeWork";
import ProcessSteps from "../components/common/ProcessSteps";

const steps = [
  { number: "01", title: "Research & Discovery", description: "We review your business, target audience, existing content, competitors, and marketing objectives." },
  { number: "02", title: "Content Strategy", description: "We identify relevant topics, keywords, formats, and distribution channels to develop a practical content plan." }, // emphasis is optional
  { number: "03", title: "Content Development", description: "We research, write, edit, and refine content according to your brand guidelines and communication requirements."},
  { number: "04", title: "Review & Optimize", description: "We assess relevant performance indicators and recommend improvements based on content objectives and available data."},
];

const contentMarketingFAQs = [
  {
    question: "What is included in content marketing services?",
    answer:
      "Content marketing services can include content strategy, SEO writing, website copywriting, thought leadership, blogs, case studies, and marketing content. The scope depends on your business requirements and objectives.",
  },
  {
    question: "How does content marketing support SEO?",
    answer:
      "Consistent, research-led content helps your website target relevant search queries, build topical authority, answer customer questions, and attract qualified organic traffic over time.",
  },
  {
    question: "Do you provide content writing services for businesses in Dubai?",
    answer:
      "Yes. We create market-aware content for businesses in Dubai and the wider UAE, aligned with local audiences, search intent, brand positioning, and commercial goals.",
  },
  {
    question: "Can content marketing support lead generation?",
    answer:
      "Yes. Useful content attracts relevant prospects, demonstrates expertise, addresses buying objections, and moves audiences toward enquiries, calls, or sales conversations.",
  },
];

function ContentMarketing() {
  return (
    <>
      <SubpageHero
        breadcrumb="Our Services / Content Marketing"
        eyebrow="Content marketing Services in DUBAI"
        heading="Content That Supports"
        highlightedText="Your Business Goals."
        paragraphs={[
          "Content marketing plays an important role in how customers discover, understand, and evaluate a business. A clear content strategy helps businesses communicate their expertise, improve search visibility, and support customer decisions.",
          "At Deltaz Media, we provide content marketing services in Dubai and across the UAE, combining research, strategy, and copywriting to create relevant content for websites, search engines, social platforms, and marketing campaigns.",
        ]}
        ctaText="Discuss Your Content requirements"
        image={contentHeroImage}
        imageAlt="Content marketing planning imagery"
        visualLabel="Content That"
        visualLabelSecondary="Converts"
        headingId="content-hero-heading"
      />
      <ServiceApproach
      id="content-approach"
      heading={
        <>
          A More <span className="text-[#0ea4af]">Focused Approach</span>
          <br className="hidden sm:block" /> to Content Marketing
        </>
      }
      paragraphs={[
        "Effective content starts with an understanding of the business, its audience, and the purpose behind each piece of communication.",
        "We develop content strategies based on audience research, search behaviour, competitor insights, and business priorities. This helps establish consistent messaging and ensures content supports wider digital marketing efforts.",
      ]}
      highlight="Our focus is on creating useful, relevant content rather than increasing publishing volume without a clear objective."
      image={contentApproachImage}
      imageAlt="Content strategists reviewing marketing performance charts"
      imageClassName="left-[-29.93%] top-0 h-full w-[149.08%] max-w-none object-cover"
    />
      <ServiceCards {...contentMarketingServiceCards} />
      {/* <ContentMethodology /> */}
      {/* <HowWeWork /> */}
      <ProcessSteps
      id="our-process"
      heading="HOW WE WORK"
      intro="A Clear Process From Planning to Execution."
      steps={steps}
    />
      <ContentResearch />
      <FAQSection items={contentMarketingFAQs} />
      {/* <ContentPerformance /> */}
      {/* <ContentAdvantage /> */}
      <ContentCTA />
    </>
  );
}

export default ContentMarketing;
