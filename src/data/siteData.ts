export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  shortKeywords: string[];
  fullKeywords: string[];
  iconType: "website" | "app" | "marketing" | "growth";
  iconBackground?: string;
  href: string;
}

export interface PortfolioItem {
  title: string;
  category: string;
  description: string;
  tags: string[];
  url: string;
  gradient: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "website",
    title: "Website Development",
    shortDescription:
      "Custom, responsive, and SEO-friendly websites built with modern technologies. From corporate sites to e-commerce platforms.",
    fullDescription:
      "Custom, responsive, and SEO-friendly websites built with modern technologies. From corporate sites to e-commerce platforms, we create digital experiences that convert visitors into customers.",
    shortKeywords: ["Responsive", "SEO Ready", "E-Commerce", "CMS"],
    fullKeywords: ["Responsive", "SEO Ready", "E-Commerce", "CMS", "WordPress", "React"],
    iconType: "website",
    href: "/services#website",
  },
  {
    id: "app",
    title: "Application Development",
    shortDescription:
      "Native and cross-platform mobile applications for iOS and Android with intuitive user interfaces.",
    fullDescription:
      "Native and cross-platform mobile applications for iOS and Android with intuitive user interfaces. We build apps that users love and businesses rely on.",
    shortKeywords: ["iOS", "Android", "Flutter", "React Native"],
    fullKeywords: ["iOS", "Android", "Flutter", "React Native", "Firebase"],
    iconType: "app",
    iconBackground: "linear-gradient(135deg, #1e5aa8, #4a90d9)",
    href: "/services#app",
  },
  {
    id: "marketing",
    title: "Digital AI Marketing",
    shortDescription:
      "Leverage artificial intelligence to optimize your digital marketing campaigns and maximize ROI.",
    fullDescription:
      "Leverage artificial intelligence to optimize your digital marketing campaigns and maximize ROI. Data-driven strategies for measurable results.",
    shortKeywords: ["AI Analytics", "Automation", "PPC", "Social Media"],
    fullKeywords: ["AI Analytics", "Automation", "PPC", "Social Media", "SEO"],
    iconType: "marketing",
    iconBackground: "linear-gradient(135deg, #f59e0b, #ef4444)",
    href: "/services#marketing",
  },
  {
    id: "growth",
    title: "Digital Growth Partner",
    shortDescription:
      "End-to-end digital transformation consulting with data-driven strategies to scale your business.",
    fullDescription:
      "End-to-end digital transformation consulting with data-driven strategies to scale your business. We help you navigate the digital landscape.",
    shortKeywords: ["Strategy", "Analytics", "Scaling", "Consulting"],
    fullKeywords: ["Strategy", "Analytics", "Scaling", "Consulting", "Automation"],
    iconType: "growth",
    iconBackground: "linear-gradient(135deg, #10b981, #06b6d4)",
    href: "/services#growth",
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    title: "InstaFurnitures.ae",
    category: "E-Commerce",
    description:
      "Premium furniture e-commerce platform with AR visualization for UAE market.",
    tags: ["React", "Node.js", "Payment Gateway"],
    url: "https://instafurnitures.ae",
    gradient: "linear-gradient(135deg, #1e3a5f, #0f172a)",
  },
  {
    title: "MonacoMarble.ae",
    category: "Corporate",
    description:
      "Luxury marble supplier website with immersive galleries and multilingual support.",
    tags: ["WordPress", "Custom Theme", "Multilingual"],
    url: "https://monacomarble.ae",
    gradient: "linear-gradient(135deg, #374151, #1f2937)",
  },
  {
    title: "FirstChoiceDiamond.co",
    category: "Diamond Trading",
    description:
      "High-end diamond trading platform with real-time inventory and secure B2B transactions.",
    tags: ["Custom CMS", "Secure API", "SSL"],
    url: "https://firstchoicediamond.co",
    gradient: "linear-gradient(135deg, #312e81, #1e1b4b)",
  },
];

export const TRUSTED_CLIENTS = [
  "InstaFurnitures",
  "MonacoMarble",
  "FirstChoiceDiamond",
  "LoyalSafar",
  "SudeekshaCoaching",
];

