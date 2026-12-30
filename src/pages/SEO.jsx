import SubpageHero from "../components/services/SubpageHero";
import seoHeroSearch from "../assets/seo-hero-search.png";
import seoHeroChart from "../assets/insights-chart.svg";
import ServiceCards from "../components/services/ServiceCards";
import { seoServiceCards } from "../data/serviceCardSections";
import ServiceApproach from "../components/services/ServiceApproach";
import contentApproachImage from "../assets/image4.png";
import FAQSection from "../components/services/FAQSection";
import FocusAreas from "../components/common/FocusAreas";
import ProcessFlow from "../components/common/ProcessFlow";
import LocationChips from "../components/common/LocationChips";
import dubaiImage from "../assets/div.png";
import CTACard from "../components/common/CTACard";
const seoFAQs = [
  {
    question: "What do your SEO services include?",
    answer:
      "Our SEO services can include technical reviews, keyword and search-intent research, on-page optimisation, content recommendations, local SEO, and performance reporting. The priorities depend on your website and business goals.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "SEO is an ongoing process, and results depend on factors such as your website's current condition, competition, and the work required. We focus on making practical improvements and tracking progress over time rather than promising a fixed timeline.",
  },
  {
    question: "Do you provide local SEO in Dubai?",
    answer:
      "Yes. We help businesses improve their local search presence in Dubai and across the UAE through relevant local targeting, business information optimisation, and content aligned with local search intent.",
  },
  {
    question: "Can SEO help my business attract more relevant enquiries?",
    answer:
      "SEO can help connect your website with people searching for relevant products or services. We align search targeting and website content with your audience and commercial objectives to support qualified visits and enquiries.",
  },
];


const seoFocusAreas = [
  {
    number: "01",
    title: "Search intent",
    description:
      "Keywords and pages built around what your customers are actually looking for.",
  },
  {
    number: "02",
    title: "Technical foundations",
    description:
      "A fast, crawlable, well-structured website that search engines can understand.",
  },
  {
    number: "03",
    title: "Relevant content",
    description:
      "Useful pages and articles that answer questions and support your services.",
  },
  {
    number: "04",
    title: "Local visibility",
    description:
      "Stronger presence in local search, maps, and business listings where location matters.",
  },
  {
    number: "05",
    title: "Measured progress",
    description:
      "Clear reporting on rankings, traffic, and enquiries, with ongoing improvements where needed.",
  },
];

const seoProcessSteps = [
  {
    number: "01",
    title: "Discovery & Audit",
    description:
      "We review your website, current search visibility, competitors, and business objectives.",
  },
  {
    number: "02",
    title: "Research & Priorities",
    description:
      "We identify relevant search intent, keyword opportunities, and technical or content priorities.",
  },
  {
    number: "03",
    title: "SEO Strategy",
    description:
      "We create a practical plan for technical improvements, content, and local search where relevant.",
  },
  {
    number: "04",
    title: "Implementation",
    description:
      "We carry out agreed optimisations and support improvements across priority pages.",
  },
  {
    number: "05",
    title: "Measure & Improve",
    description:
      "We review search performance and use the findings to guide ongoing recommendations.",
  },
];

function SEO() {
  return (
    <>
      <SubpageHero
        breadcrumb="Our Services / SEO"
        eyebrow="SEO Services in DUBAI"
        heading="Improve Your Visibility Where"
        highlightedText="Customers Are Searching."
        paragraphs={[
          "A well-planned SEO strategy helps your website become more accessible, relevant, and visible for searches connected to your business.",
          "At Deltaz Media, we provide SEO services in Dubai and across the UAE, covering technical SEO, content optimisation, local SEO, keyword research, and ongoing search performance analysis.",
          "Our approach focuses on relevant search opportunities, website quality, and practical improvements that support your business objectives.",
        ]}
        ctaText="Discuss Your SEO Requirements"
        image={seoHeroSearch}
        secondaryImage={seoHeroChart}
        visualVariant="search"
        imageAlt="SEO search results visibility"
        visualLabel="Rank"
        visualLabelSecondary="Higher"
        headingId="seo-hero-heading"
      />
          <ServiceApproach
      id="content-approach"
      heading={
        <>
          <span className="text-[#0ea4af]"> SEO Built </span>
          Around Relevant
          <br className="hidden sm:block" />
          Search Demand
        </>
      }
      paragraphs={[
        "Effective SEO involves more than improving keyword positions. It requires understanding what your potential customers search for, the information they expect to find, and how your website compares with competing results.",
        "We evaluate your current search visibility, website structure, competitors, and content to identify areas that need improvement.",
      ]}
      highlight="Our SEO strategy prioritizes relevant search intent, technical accessibility, and content quality rather than pursuing traffic without a clear business purpose."
      image={contentApproachImage}
      imageAlt="Content strategists reviewing marketing performance charts"
      imageClassName="left-[-29.93%] top-0 h-full w-[149.08%] max-w-none object-cover"
    />
      <ServiceCards {...seoServiceCards} />

            <ProcessFlow
        id="seo-process"
        heading="Our SEO Process"
        subtitle="A Practical Approach to Sustainable Search Visibility."
        steps={seoProcessSteps}
      />
       <FocusAreas
      id="seo-focus"
      eyebrow="Why Work With Deltaz Media?"
      heading="SEO With a Clear Purpose."
      paragraphs={[
        "We approach SEO as part of a wider business and digital marketing strategy, not as a list of isolated tasks.",
        "Our work connects technical optimisation, content, and local search to help the right people find your business when they are ready to choose.",
      ]}
      listHeading="Our SEO work focuses on:"
      items={seoFocusAreas}
    />

    <ServiceApproach
  id="dubai-seo"
  heading={
    <>
      Personal Branding for CEOs, Founders &amp; Executives{" "}
      <span className="text-[#0ea4af]">in Dubai</span>
    </>
  }
  lead="Dubai's business environment brings together professionals, investors, entrepreneurs, and organizations from diverse industries and international markets."
  paragraphs={[
    "A well-developed professional presence can help executives communicate their expertise and participate more effectively in relevant industry conversations.",
    "Deltaz Media supports CEOs, founders, entrepreneurs, and senior professionals in Dubai and across Pakistan with personal branding strategies tailored to their professional backgrounds and objectives.",
  ]}
  image={dubaiImage}
  imageAlt="Executive presenting a marketing strategy in a Dubai meeting room"
  imageShape="arch"
  imageOverlay={<LocationChips />}
/>
    <FAQSection items={seoFAQs} />

    
       <CTACard
        id="seo-cta"
        heading="Build a Stronger Organic Search Presence."
        // subheading="That's okay."
        paragraphs={["Deltaz Media helps businesses identify search opportunities, improve website optimisation, and develop SEO strategies aligned with their marketing objectives."]}
        buttons={[
          { label: "Discuss Your SEO Requirements", href: "/contact" },
          // { label: "See What We've Achieved", href: "/#success-stories" },
        ]}
          headingSize="text-[22px] sm:text-[44px]"
          paragraphSize="text-sm sm:text-base"
      />
    </>
  );
}

export default SEO;
