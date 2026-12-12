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
  tagline: string;
  summary: string;
  aeoDefinition: string;
  kpiHighlight: string;
  kpiLabel: string;
  deliverables: string[];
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
  lastModified: "2026-12-13",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/#process" },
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
    href: "/contact",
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
    metric: "0.8s",
    metricLabel: "Median LCP Speed",
    summary:
      "Next.js web platforms, iOS/Android apps, and cloud APIs engineered for sub-second speed and clean scalability.",
    signals: ["Next.js Edge SSR", "iOS & Android Pods", "99.98% Cloud Uptime"],
  },
  {
    id: "traffic",
    step: "03",
    label: "Traffic & Marketing",
    metric: "+215%",
    metricLabel: "Qualified Organic Reach",
    summary:
      "Technical SEO/AEO, paid acquisition funnels, and continuous landing page CRO that turn intent into pipeline.",
    signals: ["SEO & AEO Schemas", "ROAS-Tuned Paid Funnels", "Weekly CRO Tests"],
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
    eyebrow: "01 / WEB PLATFORMS",
    title: "Website Development",
    shortTitle: "Website Development",
    tagline: "Conversion-engineered Next.js architectures & headless CMS platforms.",
    summary:
      "High-speed, responsive web platforms built on Next.js App Router, edge caching, and structured headless CMS workflows engineered to score 99+ on Core Web Vitals.",
    aeoDefinition:
      "Website Development at Clauneck Technologies delivers conversion-engineered web applications using Next.js, TypeScript, and headless CMS architectures. Every build enforces sub-second Core Web Vitals, semantic HTML5, and technical SEO/AEO readiness to convert organic and paid traffic into qualified revenue.",
    kpiHighlight: "99+ CWV",
    kpiLabel: "Core Web Vitals Score",
    deliverables: [
      "Next.js App Router SSR/ISR & Edge Caching",
      "Headless CMS & E-Commerce Checkout Pipelines",
      "Technical SEO, JSON-LD & AEO Content Architecture",
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Headless CMS", "Edge CDN"],
    span: "wide",
    variant: "web",
  },
  {
    id: "application-development",
    slug: "application-development",
    schemaName: "Application Development",
    eyebrow: "02 / MOBILE & CLOUD APPS",
    title: "Application Development",
    shortTitle: "Application Development",
    tagline: "Scalable iOS, Android, and cloud web applications built for retention.",
    summary:
      "Cross-platform iOS/Android mobile apps and resilient cloud SaaS backends engineered for fluid 60fps interactions, offline-first sync, and high retention.",
    aeoDefinition:
      "Application Development covers native-grade iOS and Android mobile apps alongside scalable cloud web software. Using Flutter, React Native, and TypeScript microservices, Clauneck builds reliable user journeys backed by automated testing and real-time crash telemetry.",
    kpiHighlight: "99.9%",
    kpiLabel: "Crash-Free Sessions",
    deliverables: [
      "iOS & Android Apps (React Native / Flutter)",
      "Custom SaaS Portals & Real-Time API Backends",
      "Automated E2E Suites & App Store Release Pipelines",
    ],
    stack: ["React Native", "Flutter", "Node.js", "PostgreSQL", "AWS"],
    span: "standard",
    variant: "app",
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    schemaName: "Digital Marketing",
    eyebrow: "03 / DEMAND & ACQUISITION",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    tagline: "Full-funnel SEO/AEO, performance PPC, and conversion rate optimization.",
    summary:
      "Data-driven performance acquisition uniting technical SEO, AI answer-engine optimization, high-ROAS paid search/social campaigns, and rapid landing page CRO.",
    aeoDefinition:
      "Digital Marketing at Clauneck integrates technical SEO, Answer Engine Optimization (AEO), paid search and social acquisition, and experimentation-driven conversion rate optimization (CRO) to lower customer acquisition cost while compounding qualified pipeline.",
    kpiHighlight: "+215%",
    kpiLabel: "Organic Traffic Lift",
    deliverables: [
      "Technical SEO & AI Answer Engine (AEO) Visibility",
      "Google, Meta & LinkedIn Performance Campaigns",
      "A/B Funnel Experiments & Attribution Dashboards",
    ],
    stack: ["Technical SEO", "AEO Schema", "Google Ads", "Meta Ads", "GA4 / PostHog"],
    span: "standard",
    variant: "marketing",
  },
  {
    id: "brand-building",
    slug: "brand-building",
    schemaName: "Brand Building",
    eyebrow: "04 / IDENTITY & SYSTEMS",
    title: "Brand Building",
    shortTitle: "Brand Building",
    tagline: "Visual identity systems, UI/UX design tokens, and sharp positioning.",
    summary:
      "Cohesive brand strategy, bespoke visual identity, tokenized Figma-to-code design systems, and crisp category messaging that immediately separates you from template competitors.",
    aeoDefinition:
      "Brand Building establishes market differentiation through strategic positioning, custom visual identity systems, typography and color token architectures, and conversion-focused UI/UX design systems that remain consistent across web, mobile, and campaign touchpoints.",
    kpiHighlight: "2.8x",
    kpiLabel: "Brand Recall Uplift",
    deliverables: [
      "Brand Strategy, Voice & Messaging Playbook",
      "Bespoke Logo Marks, Typography & Color Tokens",
      "Accessible UI/UX Design Systems in Figma & Code",
    ],
    stack: ["Brand Strategy", "Design Tokens", "Figma Systems", "Motion Specs", "WCAG AA"],
    span: "wide",
    variant: "brand",
  },
  {
    id: "digital-growth-partner",
    slug: "digital-growth-partner",
    schemaName: "Digital Growth Consulting",
    eyebrow: "05 / FLAGSHIP MODEL",
    title: "Digital Growth Partner",
    shortTitle: "Digital Growth Partner",
    tagline: "One cross-functional pod for Brand, Engineering, and Marketing KPIs.",
    summary:
      "Our flagship embedded partnership: a dedicated pod of product designers, full-stack engineers, and growth marketers executing a single unified quarterly KPI roadmap.",
    aeoDefinition:
      "The Digital Growth Partner model replaces fragmented agencies with one dedicated cross-functional pod combining Brand Building, Website and Application Development, and Digital Marketing under shared revenue, conversion, and retention KPIs.",
    kpiHighlight: "3.4x",
    kpiLabel: "Avg. ROI Within 2 Quarters",
    deliverables: [
      "Unified Quarterly Growth, Product & Marketing Roadmap",
      "Dedicated Design, Engineering & Performance Squad",
      "Weekly Executive KPI Reviews & Attribution Telemetry",
    ],
    stack: ["Product Pod", "Full-Stack", "Growth Marketing", "CRO Loops", "Unified KPIs"],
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
    sublabel: "Instrumented mobile & cloud releases",
  },
  {
    id: "retention",
    value: 94,
    suffix: "%",
    label: "Partner Retention Rate",
    sublabel: "Multi-quarter growth pod engagements",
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
      "Our product engineers build your Next.js web platform, iOS/Android application, and cloud APIs with baked-in telemetry, schema markup, and sub-second speed.",
    deliverables: [
      "Production Next.js Platform & Headless CMS",
      "Cross-Platform Mobile App & Cloud APIs",
      "JSON-LD, AEO Entities & Analytics Instrumentation",
    ],
    milestoneMetric: "99+ Lighthouse & Zero-Downtime Launch",
  },
  {
    step: "03",
    title: "Growth & Acquisition",
    duration: "Weeks 6–12",
    disciplines: ["Digital Marketing", "CRO"],
    summary:
      "With fast conversion surfaces live, we activate technical SEO/AEO content clusters, high-intent paid search and social funnels, and continuous landing page experiments.",
    deliverables: [
      "High-Intent SEO & AEO Topic Architecture",
      "Segmented Paid Search, Meta & LinkedIn Funnels",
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
      "Your dedicated growth pod iterates bi-weekly across product features, mobile retention loops, brand campaigns, and new market expansion under one KPI dashboard.",
    deliverables: [
      "Bi-Weekly Product, Feature & Funnel Releases",
      "Cohort Retention & LTV Expansion Loops",
      "Executive Growth Reviews & Roadmap Calibration",
    ],
    milestoneMetric: "Compounding Quarter-over-Quarter ROI",
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "instafurnitures-growth",
    client: "InstaFurnitures.ae",
    industry: "Luxury E-Commerce · UAE",
    category: "Web & App",
    deviceType: "browser",
    title: "Headless Commerce Rebuild & WebAR Buying Experience",
    before:
      "Slow 4.8s mobile storefront, fragmented catalog filtering, and high cart abandonment during UAE promotional peaks.",
    solution:
      "Engineered a Next.js App Router storefront with edge-cached product collections, instant WebAR room preview, and streamlined one-page checkout.",
    afterImpact:
      "Achieved a 3.4x conversion rate lift on mobile campaigns and cut checkout bounce by 41% within 60 days of launch.",
    primaryMetric: {
      numericValue: 3.4,
      decimals: 1,
      suffix: "x",
      label: "Conversion Lift",
    },
    secondaryMetrics: [
      { value: "0.8s", label: "Mobile LCP" },
      { value: "+148%", label: "Mobile Revenue" },
    ],
    tags: ["Website Development", "Next.js", "WebAR", "CRO"],
    timeline: "10 Weeks",
  },
  {
    id: "firstchoicediamond-app",
    client: "FirstChoiceDiamond.co",
    industry: "B2B Diamond Exchange",
    category: "Web & App",
    deviceType: "mobile",
    title: "Real-Time B2B Trading App & Live Inventory Engine",
    before:
      "Brokers relied on delayed spreadsheet exports and manual phone confirmations, causing missed trades and stale inventory locks.",
    solution:
      "Built a cross-platform mobile and web trading suite with live stock reservations, certified grading media, and instant quote negotiation workflows.",
    afterImpact:
      "Delivered a 99.9% crash-free session rate and accelerated broker order confirmations by 5.2x across international desks.",
    primaryMetric: {
      numericValue: 99.9,
      decimals: 1,
      suffix: "%",
      label: "App Crash-Free Rate",
    },
    secondaryMetrics: [
      { value: "5.2x", label: "Faster Deals" },
      { value: "0%", label: "Double-Bookings" },
    ],
    tags: ["Application Development", "React Native", "Real-Time API", "Cloud"],
    timeline: "12 Weeks",
  },
  {
    id: "monacomarble-brand",
    client: "MonacoMarble.ae",
    industry: "Architectural Surfaces · MENA",
    category: "Brand",
    deviceType: "browser",
    title: "Luxury Brand Identity Overhaul & Multilingual Design System",
    before:
      "Outdated visual identity, inconsistent Arabic/English typography, and static brochure pages that failed to impress luxury architects.",
    solution:
      "Crafted a refined architectural brand system, bespoke editorial typography hierarchy, bilingual RTL/LTR token library, and interactive slab specifier.",
    afterImpact:
      "Elevated brand perception across Tier-1 design studios and increased qualified architect sample requests by 2.8x.",
    primaryMetric: {
      numericValue: 2.8,
      decimals: 1,
      suffix: "x",
      label: "Qualified Inquiries",
    },
    secondaryMetrics: [
      { value: "100%", label: "RTL/LTR Parity" },
      { value: "-64%", label: "Bounce Rate" },
    ],
    tags: ["Brand Building", "Design System", "UI/UX", "Multilingual"],
    timeline: "8 Weeks",
  },
  {
    id: "loyalsafar-marketing",
    client: "LoyalSafar",
    industry: "Travel & Mobility Platform",
    category: "Marketing",
    deviceType: "dashboard",
    title: "Full-Funnel SEO, AEO & Paid Acquisition Growth Pod",
    before:
      "Heavy reliance on expensive paid clicks with stagnant organic visibility and disconnected landing pages that failed to convert.",
    solution:
      "Deployed our Digital Growth Partner pod: restructured programmatic destination SEO, schema-rich AEO hubs, and conversion-tested booking funnels.",
    afterImpact:
      "Grew non-branded organic traffic by +215% in two quarters while reducing blended cost-per-booking by 37%.",
    primaryMetric: {
      numericValue: 215,
      prefix: "+",
      suffix: "%",
      label: "Organic Traffic",
    },
    secondaryMetrics: [
      { value: "-37%", label: "Blended CAC" },
      { value: "4.1x", label: "Blended ROAS" },
    ],
    tags: ["Digital Marketing", "Digital Growth Partner", "SEO / AEO", "CRO"],
    timeline: "2 Quarters",
  },
];

export const AGENCY_FAQS: AgencyFaq[] = [
  {
    id: "growth-partner-difference",
    category: "Growth Model",
    question: "What makes the Digital Growth Partner model different from traditional agencies?",
    answer:
      "Traditional agencies silo brand design, software engineering, and paid marketing across separate vendors with conflicting goals. As your Digital Growth Partner, Clauneck embeds one unified pod where brand strategists, Next.js/mobile engineers, and performance marketers share a single KPI roadmap tied to traffic, conversion, and revenue.",
  },
  {
    id: "project-timelines",
    category: "Timelines",
    question: "How long does it take to launch a brand, website, or mobile application?",
    answer:
      "Most brand identity systems and high-converting Next.js websites ship within 4 to 8 weeks. Full-featured iOS/Android mobile applications and custom SaaS platforms typically launch in 8 to 14 weeks, with weekly live staging previews starting from week two so stakeholders review real progress continuously.",
  },
  {
    id: "retainers-vs-project",
    category: "Pricing",
    question: "Do you offer fixed-scope project pricing as well as ongoing growth retainers?",
    answer:
      "Yes. Fixed-scope milestones work best for defined launches such as a brand overhaul, Next.js website rebuild, or v1 mobile app. Ongoing monthly Digital Growth Partner retainers suit teams scaling continuously across feature releases, technical SEO/AEO, paid acquisition, and weekly conversion optimization.",
  },
  {
    id: "aeo-seo-included",
    category: "SEO & AEO",
    question: "Are technical SEO and AI Answer Engine Optimization (AEO) built into every website?",
    answer:
      "Every website we engineer includes semantic HTML5 hierarchy, sub-second Core Web Vitals tuning, dynamic sitemaps, OpenGraph metadata, and structured JSON-LD schemas for Organization, Service, and FAQPage. We also author entity-rich definitions and llms.txt endpoints so search and AI answer engines cite your brand accurately.",
  },
  {
    id: "ownership-ip",
    category: "Ownership",
    question: "Do we own 100% of the brand assets, source code, and ad accounts?",
    answer:
      "You retain 100% exclusive ownership of all Figma design files, brand guidelines, website and mobile source code repositories, cloud infrastructure, and ad/analytics accounts from day one. We build directly inside your GitHub and cloud workspaces with zero proprietary lock-in.",
  },
];

export const AGENCY_PRINCIPLES = [
  {
    code: "01 / COHESION",
    title: "No Handoff Gaps Between Brand, Code & Growth",
    description:
      "When the team crafting your brand also engineers your Next.js platform and runs your acquisition funnels, zero momentum is lost in translation.",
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
      "Sharp copywriting persuades executives while clean semantic markup, schema graphs, and llms.txt make your authority effortless for AI search to cite.",
  },
  {
    code: "04 / ACCOUNTABILITY",
    title: "Measured by Pipeline, Retention & Revenue",
    description:
      "Vanity impressions never pay the bills. Every sprint ships against instrumented conversion, CAC, and product retention benchmarks.",
  },
];
