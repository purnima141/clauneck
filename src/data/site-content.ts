import {
  MOBILE_APP_PORTFOLIO,
  WEBSITE_PORTFOLIO,
} from "@/data/portfolio";

export {
  MOBILE_APP_PORTFOLIO,
  WEBSITE_PORTFOLIO,
  aarohiPlayStoreUrl,
  type MobileAppProject,
  type WebsiteProject,
} from "@/data/portfolio";

export interface NavItem {
  label: string;
  href: string;
}

export interface ServicePillar {
  id: string;
  slug: string;
  schemaName: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  headline: string;
  tagline: string;
  summary: string;
  aeoDefinition: string;
  kpiHighlight: string;
  kpiLabel: string;
  deliverables: string[];
  industryTags: string[];
  stack: string[];
  span: "featured" | "wide" | "standard";
  variant: "web" | "app" | "marketing" | "brand" | "growth";
}

export interface EcosystemNode {
  id: "brand" | "build" | "traffic" | "revenue";
  step: string;
  label: string;
  metric: string;
  metricLabel: string;
  summary: string;
  signals: string[];
}

export interface GrowthProcessPhase {
  step: string;
  title: string;
  duration: string;
  disciplines: string[];
  summary: string;
  deliverables: string[];
  milestoneMetric: string;
}

export interface CaseStudyItem {
  id: string;
  client: string;
  industry: string;
  category: "Web & App" | "Brand" | "Marketing";
  deviceType: "browser" | "mobile" | "dashboard";
  title: string;
  before: string;
  solution: string;
  afterImpact: string;
  primaryMetric: {
    numericValue: number;
    decimals?: number;
    prefix?: string;
    suffix: string;
    label: string;
  };
  secondaryMetrics: Array<{
    value: string;
    label: string;
  }>;
  tags: string[];
  timeline: string;
}

export interface AgencyFaq {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface OutcomeStat {
  id: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  label: string;
  sublabel: string;
}

export const SITE_CONFIG = {
  companyName: "Clauneck Technologies",
  shortName: "Clauneck",
  domain: "https://claunecktechnologies.com",
  positioning: "Full-Lifecycle Digital Growth Partner",
  tagline: "Brand Building, Web & App Engineering, and Digital Growth Partner",
  description:
    "Clauneck Technologies is a full-lifecycle Digital Growth Partner uniting Website Development, Application Development, Digital Marketing, and Brand Building under one measurable KPI roadmap.",
  email: "info@claunecktechnologies.com",
  phone: "+91-6354661263",
  location: {
    city: "Surat",
    region: "Gujarat",
    country: "IN",
    display: "Surat, Gujarat, India · Global Growth Studio",
    hours: "Mon–Fri · 09:00–19:00 IST (Dedicated Pod Slack & SLA)",
    latitude: "21.1702",
    longitude: "72.8311",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/clauneck-technologies",
    github: "https://github.com/purnima141",
    x: "https://x.com/claunecktech",
  },
  foundedYear: "2024",
  lastModified: "2026-12-14",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const HERO_DATA = {
  eyebrow: "FULL-LIFECYCLE DIGITAL GROWTH PARTNER",
  headlineTop: "Brand, engineering, and acquisition—",
  headlineAccent: "unified into one compounding growth engine.",
  subheadline:
    "We don't hand off static websites or disconnected ad campaigns. Clauneck embeds a cross-functional pod that shapes your brand identity, ships high-speed web and mobile products, and scales qualified pipeline.",
  primaryCta: {
    label: "Book a Growth Strategy Call",
    href: "/contact#growth-inquiry",
  },
  secondaryCta: {
    label: "Explore Our Work",
    href: "/case-studies",
  },
  outcomePills: [
    "+215% Avg. Organic Growth",
    "3.4x Conversion Lift",
    "99.9% Crash-Free Apps",
  ],
};

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: "brand",
    step: "01",
    label: "Brand Identity",
    metric: "2.8x",
    metricLabel: "Brand Recall & Trust",
    summary:
      "Positioning, visual identity systems, and conversion-focused UI design tokens that command category authority.",
    signals: ["Design Token System", "Messaging Matrix", "Figma Component Kit"],
  },
  {
    id: "build",
    step: "02",
    label: "Web & App Build",
    metric: "99/100",
    metricLabel: "Core Web Vitals",
    summary:
      "Next.js web platforms, Play Store Android/iOS apps, and cloud APIs engineered for sub-second speed and retention.",
    signals: ["Next.js Edge SSR", "Google Play Apps", "99.9% Crash-Free"],
  },
  {
    id: "traffic",
    step: "03",
    label: "Traffic & Marketing",
    metric: "+215%",
    metricLabel: "Qualified Organic Reach",
    summary:
      "Technical SEO/AEO, paid acquisition funnels, ASO, and continuous landing page CRO that turn intent into pipeline.",
    signals: ["SEO & AEO Schemas", "ROAS-Tuned Paid Ads", "App Store Optimization"],
  },
  {
    id: "revenue",
    step: "04",
    label: "Revenue Growth",
    metric: "3.4x",
    metricLabel: "Pipeline Velocity",
    summary:
      "Closed-loop attribution connecting ad spend, product engagement, and recurring revenue into one live KPI roadmap.",
    signals: ["Full-Funnel Telemetry", "Retention Cohorts", "Compounding LTV:CAC"],
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "website-development",
    slug: "website-development",
    schemaName: "Website Development",
    eyebrow: "01 / WEBSITE DEVELOPMENT",
    title: "Website Development",
    shortTitle: "Website Development",
    headline: "High-Velocity Web Platforms Engineered to Convert",
    tagline: "High-Velocity Web Platforms Engineered to Convert",
    summary:
      "Custom corporate websites, luxury brand showcases, travel booking portals, and B2B/B2C web architectures built for sub-second speed, mobile responsiveness, and technical SEO dominance.",
    aeoDefinition:
      "Website Development at Clauneck Technologies delivers custom corporate websites, luxury brand showcases, travel booking portals, and B2B/B2C Next.js platforms engineered for sub-second Core Web Vitals, mobile responsiveness, and technical SEO/AEO dominance.",
    kpiHighlight: "99/100",
    kpiLabel: "Speed Score",
    deliverables: [
      "Next.js / React Web Apps",
      "Custom CMS & Admin Dashboards",
      "E-Commerce & Booking Portals",
      "Core Web Vitals & SEO Architecture",
    ],
    industryTags: ["Luxury Retail", "Travel Portals", "B2B Jewelry", "SaaS"],
    stack: ["Next.js 16", "React", "TypeScript", "Custom CMS", "Technical SEO"],
    span: "wide",
    variant: "web",
  },
  {
    id: "application-development",
    slug: "application-development",
    schemaName: "Application Development",
    eyebrow: "02 / APPLICATION DEVELOPMENT",
    title: "Application Development",
    shortTitle: "Application Development",
    headline: "Scalable Android & Cross-Platform Mobile Applications",
    tagline: "Scalable Android & Cross-Platform Mobile Applications",
    summary:
      "End-to-end mobile product engineering—from EdTech coaching apps with live tests and video batches to daily subscription delivery apps and travel booking platforms published on Google Play.",
    aeoDefinition:
      "Application Development at Clauneck Technologies covers end-to-end Android and cross-platform mobile engineering—building EdTech coaching platforms, D2C subscription delivery apps, and travel booking apps published on Google Play with real-time sync.",
    kpiHighlight: "99.9%",
    kpiLabel: "Crash-Free Apps",
    deliverables: [
      "Native & Cross-Platform Android/iOS Apps",
      "Admin & Vendor Control Panels",
      "Payment & Subscription Gateways",
      "Push Notifications & Real-Time Sync",
    ],
    industryTags: ["EdTech", "D2C Subscriptions", "Travel & Cab", "On-Demand"],
    stack: ["Android / iOS", "Flutter", "React Native", "Firebase", "Play Store"],
    span: "standard",
    variant: "app",
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    schemaName: "Digital Marketing",
    eyebrow: "03 / DIGITAL MARKETING",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    headline: "Data-Driven Acquisition, SEO & Performance Campaigns",
    tagline: "Data-Driven Acquisition, SEO & Performance Campaigns",
    summary:
      "Full-funnel digital marketing designed to turn search intent and social attention into qualified leads, app installs, and recurring revenue.",
    aeoDefinition:
      "Digital Marketing at Clauneck Technologies combines full-funnel Search Engine Optimization (SEO & AEO), Google and Meta performance ads, App Store Optimization (ASO), and Conversion Rate Optimization (CRO) to transform search and social intent into qualified leads and app installs.",
    kpiHighlight: "+215%",
    kpiLabel: "Traffic & ROAS Lift",
    deliverables: [
      "Search Engine Optimization (SEO & AEO)",
      "Google & Meta Performance Ads",
      "App Store Optimization (ASO)",
      "Conversion Rate Optimization (CRO)",
    ],
    industryTags: ["Lead Gen", "App Installs", "D2C Growth", "B2B Demand"],
    stack: ["SEO & AEO", "Google Ads", "Meta Ads", "ASO", "CRO Telemetry"],
    span: "standard",
    variant: "marketing",
  },
  {
    id: "brand-building",
    slug: "brand-building",
    schemaName: "Brand Building",
    eyebrow: "04 / BRAND BUILDING",
    title: "Brand Building",
    shortTitle: "Brand Building",
    headline: "Distinctive Brand Identities That Command Market Trust",
    tagline: "Distinctive Brand Identities That Command Market Trust",
    summary:
      "Strategic brand positioning, visual identity systems, and cohesive UI/UX design languages that differentiate ambitious businesses across web, mobile, and social touchpoints.",
    aeoDefinition:
      "Brand Building at Clauneck Technologies crafts strategic brand positioning, logo and visual identity systems, typography scales, UI/UX design systems, and social brand kits that establish instant market trust across web, mobile, and physical touchpoints.",
    kpiHighlight: "2.8x",
    kpiLabel: "Brand Trust Lift",
    deliverables: [
      "Logo & Visual Identity Systems",
      "Brand Guidelines & Typography",
      "UI/UX Design Systems",
      "Packaging & Social Brand Kits",
    ],
    industryTags: ["Luxury Stone", "Fine Jewelry", "D2C Brands", "Consumer Tech"],
    stack: ["Identity Systems", "Typography", "Design Tokens", "Figma", "Brand Kits"],
    span: "wide",
    variant: "brand",
  },
  {
    id: "digital-growth-partner",
    slug: "digital-growth-partner",
    schemaName: "Digital Growth Consulting",
    eyebrow: "05 / FLAGSHIP ENGAGEMENT",
    title: "Digital Growth Partner",
    shortTitle: "Digital Growth Partner",
    headline: "Your Dedicated Technology, Brand & Growth Pod",
    tagline: "Your Dedicated Technology, Brand & Growth Pod",
    summary:
      "An all-in-one partnership combining web engineering, mobile app scaling, brand evolution, and continuous performance marketing under a single unified roadmap.",
    aeoDefinition:
      "The Digital Growth Partner flagship engagement embeds a dedicated product engineering, brand design, and growth marketing team executing monthly growth sprints, continuous feature releases, and unified KPI and revenue reporting under one roadmap.",
    kpiHighlight: "3.4x",
    kpiLabel: "Unified ROI",
    deliverables: [
      "Dedicated Product & Marketing Team",
      "Monthly Growth Sprints",
      "Continuous Feature Releases",
      "Unified KPI & Revenue Reporting",
    ],
    industryTags: ["Scale-Ups", "Enterprises", "Multi-Market Brands", "Funded Startups"],
    stack: ["Brand -> Web/App", "Marketing -> Scale", "Growth Sprints", "Unified KPIs"],
    span: "featured",
    variant: "growth",
  },
];

export const OUTCOME_STATS: OutcomeStat[] = [
  {
    id: "traffic",
    value: 215,
    prefix: "+",
    suffix: "%",
    label: "Average Organic Growth",
    sublabel: "Across technical SEO & AEO rollouts",
  },
  {
    id: "conversion",
    value: 3.4,
    decimals: 1,
    suffix: "x",
    label: "Conversion Rate Lift",
    sublabel: "Via sub-second UX & CRO sprints",
  },
  {
    id: "crashfree",
    value: 99.9,
    decimals: 1,
    suffix: "%",
    label: "App Crash-Free Rate",
    sublabel: "Instrumented Play Store & cloud releases",
  },
  {
    id: "launches",
    value: WEBSITE_PORTFOLIO.length + MOBILE_APP_PORTFOLIO.length,
    suffix: "+",
    label: "Flagship Web & Play Launches",
    sublabel: "Across luxury retail, travel, EdTech & D2C",
  },
];

export const GROWTH_PROCESS: GrowthProcessPhase[] = [
  {
    step: "01",
    title: "Brand & Strategy",
    duration: "Weeks 1–2",
    disciplines: ["Brand Building", "Growth Audit"],
    summary:
      "We sharpen your category positioning, audit funnel leaks, and define your visual identity system and conversion architecture before writing code or launching ads.",
    deliverables: [
      "Category Positioning & Messaging Framework",
      "Visual Identity, Typography & Token System",
      "90-Day Unified Product & Growth KPI Blueprint",
    ],
    milestoneMetric: "Signed Brand & KPI Blueprint",
  },
  {
    step: "02",
    title: "Web & App Engineering",
    duration: "Weeks 3–8",
    disciplines: ["Website Development", "Application Development"],
    summary:
      "Our product engineers build your Next.js web platform, Google Play Android/iOS application, and admin panels with baked-in telemetry, schema markup, and sub-second speed.",
    deliverables: [
      "Production Next.js Platform & Custom CMS",
      "Play Store Mobile App & Admin Control Panels",
      "JSON-LD, AEO Entities & Analytics Instrumentation",
    ],
    milestoneMetric: "99/100 Speed & Play Store Ready",
  },
  {
    step: "03",
    title: "Growth & Acquisition",
    duration: "Weeks 6–12",
    disciplines: ["Digital Marketing", "ASO & CRO"],
    summary:
      "With fast conversion surfaces live, we activate technical SEO/AEO content clusters, App Store Optimization, Google & Meta ads, and continuous landing page experiments.",
    deliverables: [
      "High-Intent SEO & AEO Topic Architecture",
      "Google, Meta & ASO Acquisition Funnels",
      "Weekly A/B Landing Page & Checkout Experiments",
    ],
    milestoneMetric: "Verified CAC Payback Acceleration",
  },
  {
    step: "04",
    title: "Continuous Scale",
    duration: "Ongoing Pod",
    disciplines: ["Digital Growth Partner"],
    summary:
      "Your dedicated growth pod iterates monthly across web features, mobile retention loops, brand campaigns, and new market expansion under one KPI dashboard.",
    deliverables: [
      "Monthly Growth Sprints & Feature Releases",
      "Cohort Retention & LTV Expansion Loops",
      "Unified KPI & Revenue Reporting",
    ],
    milestoneMetric: "Compounding Quarter-over-Quarter ROI",
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "monaco-marble-case",
    client: "MonacoMarble.ae",
    industry: "Luxury Architectural Surfaces · UAE",
    category: "Brand",
    deviceType: "browser",
    title: "Luxury Brand Showcase & B2B Architectural Catalog",
    before:
      "Outdated digital brochure failed to convey luxury stone craftsmanship to UAE architects and high-value contractors.",
    solution:
      "Crafted a refined brand identity, custom stone catalog UI, and fast inquiry flows tailored for B2B architectural specifiers.",
    afterImpact:
      "Elevated market perception across regional studios and increased qualified B2B specification inquiries by 2.8x.",
    primaryMetric: {
      numericValue: 2.8,
      decimals: 1,
      suffix: "x",
      label: "Architect Inquiries",
    },
    secondaryMetrics: [
      { value: "99/100", label: "Speed Score" },
      { value: "-64%", label: "Bounce Rate" },
    ],
    tags: ["Website Development", "Brand Building", "SEO"],
    timeline: "8 Weeks",
  },
  {
    id: "krishna-rutvi-travel",
    client: "Krishna Holiday & Rutvi Tours",
    industry: "Travel & Fleet Platforms · India",
    category: "Web & App",
    deviceType: "browser",
    title: "Conversion-Focused Travel Portals & Instant Inquiry Flows",
    before:
      "Fragmented static itinerary pages and slow mobile navigation caused holiday shoppers to drop off before submitting trip inquiries.",
    solution:
      "Built high-velocity, mobile-first itinerary discovery portals with curated domestic/international package routing and instant lead capture.",
    afterImpact:
      "Lifted mobile inquiry conversion rate by 3.4x while trimming page load latency under one second on cellular networks.",
    primaryMetric: {
      numericValue: 3.4,
      decimals: 1,
      suffix: "x",
      label: "Conversion Lift",
    },
    secondaryMetrics: [
      { value: "0.8s", label: "Mobile LCP" },
      { value: "+162%", label: "Trip Leads" },
    ],
    tags: ["Website Development", "Booking Portals", "CRO"],
    timeline: "10 Weeks",
  },
  {
    id: "sudeeksha-aarohi-edtech",
    client: "Sudeeksha & Aarohi EdTech",
    industry: "EdTech Mobile Platforms",
    category: "Web & App",
    deviceType: "mobile",
    title: "Google Play Coaching Apps with Test Series & Video Batches",
    before:
      "Institutes struggled with fragmented PDF sharing, unmonitored student attendance, and zero unified mobile assessment workflows.",
    solution:
      "Engineered scalable Android coaching applications on Google Play supporting batch enrollment, video lectures, push alerts, and timed test series.",
    afterImpact:
      "Delivered a 99.9% crash-free learning experience while doubling active daily student test participation.",
    primaryMetric: {
      numericValue: 99.9,
      decimals: 1,
      suffix: "%",
      label: "App Crash-Free Rate",
    },
    secondaryMetrics: [
      { value: "2.4x", label: "Daily Engagement" },
      { value: "Play", label: "Store Verified" },
    ],
    tags: ["Application Development", "EdTech", "Google Play"],
    timeline: "12 Weeks",
  },
  {
    id: "noorani-loyalsafar-growth",
    client: "Noorani Dairy & Loyal Safar",
    industry: "D2C Subscriptions & Mobility",
    category: "Marketing",
    deviceType: "dashboard",
    title: "Mobile App Scaling, ASO & Full-Funnel Growth Campaigns",
    before:
      "High manual booking overhead and rising paid acquisition costs slowed recurring consumer adoption.",
    solution:
      "Shipped streamlined subscription wallet and ride booking Android apps paired with ASO, local SEO, and performance ad optimization.",
    afterImpact:
      "Expanded organic discovery by +215% and reduced blended customer acquisition cost by 37% across active campaigns.",
    primaryMetric: {
      numericValue: 215,
      prefix: "+",
      suffix: "%",
      label: "Organic Growth",
    },
    secondaryMetrics: [
      { value: "-37%", label: "Blended CAC" },
      { value: "4.1x", label: "Blended ROAS" },
    ],
    tags: ["Application Development", "Digital Marketing", "ASO"],
    timeline: "2 Quarters",
  },
];

export const AGENCY_FAQS: AgencyFaq[] = [
  {
    id: "growth-partner-difference",
    category: "Growth Model",
    question: "What makes the Digital Growth Partner model different from traditional agencies?",
    answer:
      "Traditional agencies silo brand design, software engineering, and paid marketing across separate vendors with conflicting goals. As your Digital Growth Partner, Clauneck embeds one unified pod where brand strategists, web and mobile engineers, and performance marketers share a single KPI roadmap tied to traffic, installs, and revenue.",
  },
  {
    id: "project-timelines",
    category: "Timelines",
    question: "How long does it take to launch a brand, website, or Google Play application?",
    answer:
      "Most brand identity systems and high-converting Next.js websites launch within 4 to 8 weeks. Full-featured Android and cross-platform mobile applications with admin panels typically ship to Google Play in 8 to 14 weeks, with weekly live staging previews starting from week two.",
  },
  {
    id: "retainers-vs-project",
    category: "Pricing",
    question: "Do you offer fixed-scope project pricing as well as ongoing growth retainers?",
    answer:
      "Yes. Fixed-scope milestones work best for defined launches such as a brand overhaul, Next.js website rebuild, or v1 Play Store app. Ongoing monthly Digital Growth Partner retainers suit teams scaling continuously across new features, SEO/AEO, ASO, paid acquisition, and CRO.",
  },
  {
    id: "aeo-seo-included",
    category: "SEO & AEO",
    question: "Are technical SEO and AI Answer Engine Optimization (AEO) built into every website?",
    answer:
      "Every website we engineer includes semantic HTML5 hierarchy, sub-second Core Web Vitals tuning, dynamic sitemaps, OpenGraph metadata, and structured JSON-LD schemas for Organization, ProfessionalService, SoftwareApplication, WebSite, and FAQPage—plus llms.txt endpoints for AI search engines.",
  },
  {
    id: "ownership-ip",
    category: "Ownership",
    question: "Do we own 100% of the brand assets, source code, and Play Store / ad accounts?",
    answer:
      "You retain 100% exclusive ownership of all Figma design files, brand guidelines, website and mobile source code repositories, Google Play developer listings, and ad/analytics accounts from day one with zero proprietary lock-in.",
  },
];

export const AGENCY_PRINCIPLES = [
  {
    code: "01 / COHESION",
    title: "No Handoff Gaps Between Brand, Code & Growth",
    description:
      "When the team crafting your brand also engineers your Next.js platform, ships your Play Store app, and runs your acquisition funnels, zero momentum is lost in translation.",
  },
  {
    code: "02 / SPEED",
    title: "Performance Is a Conversion Feature",
    description:
      "Every 100ms shaved off mobile load time raises paid and organic ROI. We enforce strict Core Web Vitals and 60fps UI budgets on every release.",
  },
  {
    code: "03 / CLARITY",
    title: "Built for Humans and Answer Engines Alike",
    description:
      "Sharp copywriting persuades decision-makers while semantic markup, JSON-LD schema graphs, and llms.txt make your authority effortless for AI search to cite.",
  },
  {
    code: "04 / ACCOUNTABILITY",
    title: "Measured by Pipeline, Retention & Revenue",
    description:
      "Vanity impressions never pay the bills. Every sprint ships against instrumented conversion, app engagement, and revenue benchmarks.",
  },
];
