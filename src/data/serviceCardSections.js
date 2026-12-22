import websiteIcon from "../assets/shared-service-icon-website.svg";
import marketingIcon from "../assets/shared-service-icon-marketing.svg";
import seoIcon from "../assets/shared-service-icon-seo.svg";
import thoughtLeadershipIcon from "../assets/shared-service-icon-thought-leadership.svg";
import planningIcon from "../assets/shared-service-icon-planning.svg";
import technicalSeoIcon from "../assets/technical seo.png";
import contentSeoIcon from "../assets/Content seo.png";
import localSeoIcon from "../assets/local seo.png";

export const contentMarketingServiceCards = {
  id: "content-marketing-services",
  title: ["Our Content Marketing", "Services"],
  services: [
    {
      number: "01",
      title: "SEO Content Writing",
      icon: seoIcon,
      paragraphs: [
        "We create search-optimized content that addresses relevant topics, reflects user search intent, and supports organic visibility.",
        "Our services include SEO blog writing, website content, service pages, industry articles, and existing content updates.",
        "Our content writing approach combines SEO considerations with accuracy, readability, and relevance.",
      ],
      linkLabel: "Search Engine Optimisation",
      href: "/services/seo",
    },
    {
      number: "02",
      title: "Website Copywriting",
      icon: websiteIcon,
      paragraphs: [
        "Clear website content helps visitors understand your services, business strengths, and the information they need before enquiring.",
        "We develop homepage content, About Us pages, service descriptions, and landing pages aligned with your positioning and audience.",
        "Our copywriting focuses on clarity, consistency, and a straightforward user experience.",
      ],
      linkLabel: "Website Design & Development",
      href: "/contact",
    },
    {
      number: "03",
      title: "Thought Leadership & Executive Content",
      icon: thoughtLeadershipIcon,
      paragraphs: [
        "We support founders, executives, and businesses in communicating their knowledge and industry perspectives through professionally developed content.",
        "This includes LinkedIn articles, executive ghostwriting, opinion pieces, and long-form content.",
        "The objective is to present expertise clearly and build a consistent professional presence.",
      ],
      linkLabel: "Social Media Marketing",
      href: "/services/social-media-marketing",
    },
    {
      number: "04",
      title: "Marketing & Sales Content",
      icon: marketingIcon,
      paragraphs: [
        "We create content that supports customer education, lead nurturing, and sales communication.",
        "Our services include case studies, whitepapers, buyer guides, and marketing collateral.",
        "Each asset is developed around a specific audience and communication objective.",
      ],
      linkLabel: "Explore Content Marketing",
      href: "/contact",
    },
    {
      number: "05",
      title: "Content Strategy & Planning",
      icon: planningIcon,
      paragraphs: [
        "We develop structured content plans based on business objectives, audience needs, keyword opportunities, and relevant marketing channels.",
        "Our work includes content audits, competitor research, topic development, and content calendars.",
        "This provides a clear direction for content creation and helps maintain consistency across platforms.",
      ],
      linkLabel: "Learn More",
      href: "/contact",
    },
  ],
};

export const seoServiceCards = {
  id: "seo-services",
  title: ["Three SEO Services With One", "Search Strategy."],
  description:
    "Your website needs more than keywords to compete in search. Technical performance, useful content and local visibility all contribute to how your business is discovered and evaluated.",
  services: [
    {
      number: "01",
      title: "Technical SEO",
      icon: technicalSeoIcon,
      eyebrow: "Foundation Search Engines Understand",
      paragraphs: [
        "Improve crawlability, indexing, site structure, internal linking, technical performance and on-page elements so your website is easier to discover, understand and rank.",
      ],
      linkLabel: "Explore Technical SEO",
      href: "/contact",
    },
    {
      number: "02",
      title: "Content SEO",
      icon: contentSeoIcon,
      eyebrow: "Content Customers Actually Search For",
      paragraphs: [
        "We develop and optimise service pages, landing pages, articles and other search-focused content around keyword opportunities, search intent and commercial relevance.",
      ],
      linkLabel: "Explore Content SEO",
      href: "/services/content-marketing",
    },
    {
      number: "03",
      title: "Local SEO",
      icon: localSeoIcon,
      eyebrow: "Get Found in Your Local Market",
      paragraphs: [
        "Strengthen your local search presence through Google Business Profile optimisation, location targeting, local content and strategies that help businesses compete for local searches.",
      ],
      linkLabel: "Explore Local SEO",
      href: "/contact",
    },
  ],
};
