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

export const personalBrandingServiceCards = {
  id: "personal-branding-services",
  title: ["Personal Branding That Builds", "Professional Authority"],
  description:
    "Develop a clear, credible professional presence that communicates your expertise and supports your business objectives.",
  services: [
    {
      number: "01",
      title: "Personal Brand Positioning",
      icon: planningIcon,
      paragraphs: [
        "Define the expertise, perspective, and professional strengths you want your audience to recognise.",
        "We clarify your audience, positioning, messaging, and areas of authority to create a consistent foundation for your personal brand.",
      ],
      linkLabel: "Discuss Your Brand",
      href: "/contact",
    },
    {
      number: "02",
      title: "LinkedIn Profile Strategy",
      icon: thoughtLeadershipIcon,
      paragraphs: [
        "Present your experience and value clearly through a profile structured around your professional goals.",
        "Our work can include profile messaging, content direction, and recommendations for a stronger, more consistent presence.",
      ],
      linkLabel: "Explore Social Media Marketing",
      href: "/services/social-media-marketing",
    },
    {
      number: "03",
      title: "Thought Leadership Content",
      icon: marketingIcon,
      paragraphs: [
        "Turn your knowledge and experience into useful content for the audiences and conversations that matter to your business.",
        "We support editorial planning, executive writing, and a steady point of view across relevant channels.",
      ],
      linkLabel: "Explore Content Marketing",
      href: "/services/content-marketing",
    },
    {
      number: "04",
      title: "Cross-Platform Brand Consistency",
      icon: websiteIcon,
      paragraphs: [
        "Align your professional profiles and biographies so they communicate a recognisable and coherent picture of your expertise.",
        "We review key touchpoints and help maintain consistent messaging as your brand develops.",
      ],
      linkLabel: "Contact Our Team",
      href: "/contact",
    },
  ],
};

export const socialMediaMarketingServiceCards = {
  id: "social-media-marketing-services",
  title: ["Social Media Services With", "A Clear Business Purpose"],
  description:
    "Build a consistent social media presence through strategy, relevant content, active community management, and useful performance insight.",
  services: [
    {
      number: "01",
      title: "Social Media Strategy",
      icon: planningIcon,
      paragraphs: [
        "Set clear channel priorities, audience direction, content themes, and objectives for your social media activity.",
        "Our strategy considers your positioning, market, competitors, and the role each platform plays in your wider marketing.",
      ],
      linkLabel: "Discuss Your Strategy",
      href: "/contact",
    },
    {
      number: "02",
      title: "Social Content Creation",
      icon: marketingIcon,
      paragraphs: [
        "Develop platform-relevant posts and creative content that communicate your brand clearly and give audiences a reason to engage.",
        "Content planning supports a consistent publishing rhythm without losing sight of quality or relevance.",
      ],
      linkLabel: "Explore Content Marketing",
      href: "/services/content-marketing",
    },
    {
      number: "03",
      title: "Community Management",
      icon: thoughtLeadershipIcon,
      paragraphs: [
        "Support meaningful interactions by monitoring conversations and responding to your audience with a consistent brand voice.",
        "Community activity helps maintain an approachable, responsive presence across selected channels.",
      ],
      linkLabel: "Contact Our Team",
      href: "/contact",
    },
    {
      number: "04",
      title: "Reporting & Optimisation",
      icon: seoIcon,
      paragraphs: [
        "Review channel and content performance against agreed objectives to understand what is reaching and engaging your audience.",
        "Use those findings to refine content priorities and make informed adjustments over time.",
      ],
      linkLabel: "Explore Performance Marketing",
      href: "/services/performance-marketing",
    },
  ],
};

export const leadGenerationServiceCards = {
  id: "lead-generation-services",
  title: ["Lead Generation Services That", "Support Better Enquiries"],
  description:
    "Connect audience targeting, useful landing experiences, and practical follow-up to attract prospects aligned with your business.",
  services: [
    {
      number: "01",
      title: "Lead Generation Strategy",
      icon: planningIcon,
      paragraphs: [
        "Define your target prospects, offer, channels, and qualification criteria before building acquisition activity.",
        "A clear strategy helps align marketing activity with the way your business evaluates and follows up on opportunities.",
      ],
      linkLabel: "Discuss Lead Generation",
      href: "/contact",
    },
    {
      number: "02",
      title: "Campaign & Channel Management",
      icon: marketingIcon,
      paragraphs: [
        "Reach relevant prospects through coordinated paid campaigns and digital channels suited to your audience and objectives.",
        "Campaigns are reviewed against lead quality and agreed outcomes, not enquiry volume alone.",
      ],
      linkLabel: "Explore Performance Marketing",
      href: "/services/performance-marketing",
    },
    {
      number: "03",
      title: "Landing Pages & Conversion Paths",
      icon: websiteIcon,
      paragraphs: [
        "Give interested prospects a clear next step with focused landing page messaging and a straightforward enquiry journey.",
        "We consider page content, calls to action, and friction points that can affect completed enquiries.",
      ],
      linkLabel: "Explore Web Development",
      href: "/services/web-development",
    },
    {
      number: "04",
      title: "Lead Nurturing & Measurement",
      icon: seoIcon,
      paragraphs: [
        "Use relevant content and follow-up journeys to help prospects evaluate your offer and move toward a conversation.",
        "Measurement provides visibility into campaign response and helps identify opportunities to improve lead quality.",
      ],
      linkLabel: "Explore Content Marketing",
      href: "/services/content-marketing",
    },
  ],
};

export const performanceMarketingServiceCards = {
  id: "performance-marketing-services",
  title: ["Performance Marketing Focused", "On Measurable Outcomes"],
  description:
    "Plan, manage, and improve paid campaigns around relevant audiences, clear conversion goals, and informed decisions.",
  services: [
    {
      number: "01",
      title: "Paid Search Campaigns",
      icon: seoIcon,
      paragraphs: [
        "Connect search advertising with the queries, offers, and conversion actions that matter to your business.",
        "Campaign structure and targeting are guided by your objectives, audience, and available performance data.",
      ],
      linkLabel: "Discuss Paid Search",
      href: "/contact",
    },
    {
      number: "02",
      title: "Paid Social Campaigns",
      icon: marketingIcon,
      paragraphs: [
        "Use paid social placements to reach defined audiences with relevant creative and campaign messaging.",
        "We align channel selection, targeting, and campaign objectives with your wider marketing plan.",
      ],
      linkLabel: "Explore Social Media Marketing",
      href: "/services/social-media-marketing",
    },
    {
      number: "03",
      title: "Conversion Optimisation",
      icon: websiteIcon,
      paragraphs: [
        "Review the journey from campaign click to customer action and identify practical opportunities to reduce friction.",
        "Landing page clarity and conversion paths are considered alongside campaign performance.",
      ],
      linkLabel: "Explore Web Development",
      href: "/services/web-development",
    },
    {
      number: "04",
      title: "Measurement & Campaign Reporting",
      icon: planningIcon,
      paragraphs: [
        "Track agreed performance indicators to understand how campaigns are contributing to your business objectives.",
        "Regular review supports practical testing and adjustments based on the results available.",
      ],
      linkLabel: "Discuss Your Campaigns",
      href: "/contact",
    },
  ],
};

export const webDevelopmentServiceCards = {
  id: "web-development-services",
  title: ["Web Development Built Around", "Your Business Requirements"],
  description:
    "Create practical digital experiences with clear user journeys, relevant functionality, and a foundation that can be maintained as your business grows.",
  services: [
    {
      number: "01",
      title: "Business Websites",
      icon: websiteIcon,
      paragraphs: [
        "Build a business website that presents your services clearly and gives visitors straightforward ways to take the next step.",
        "Structure, content, and functionality are planned around your audience and business requirements.",
      ],
      linkLabel: "Discuss Your Website",
      href: "/contact",
    },
    {
      number: "02",
      title: "E-commerce Development",
      icon: marketingIcon,
      paragraphs: [
        "Develop online storefronts with product discovery and purchase journeys suited to your catalogue and customers.",
        "Project scope can include the features and integrations required to support day-to-day store operations.",
      ],
      linkLabel: "Discuss E-commerce",
      href: "/contact",
    },
    {
      number: "03",
      title: "Web Applications & Integrations",
      icon: planningIcon,
      paragraphs: [
        "Create web-based tools and connect relevant services to support specific workflows or customer needs.",
        "We assess required functionality and existing systems to shape a practical development approach.",
      ],
      linkLabel: "Discuss Your Requirements",
      href: "/contact",
    },
    {
      number: "04",
      title: "Website Optimisation & Support",
      icon: technicalSeoIcon,
      paragraphs: [
        "Review usability, performance, and technical requirements to help keep your website effective and maintainable.",
        "Ongoing improvements can address changing business needs and opportunities identified through site use.",
      ],
      linkLabel: "Explore SEO Services",
      href: "/services/seo",
    },
  ],
};
