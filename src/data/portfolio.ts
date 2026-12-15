export interface WebsiteProject {
  id: string;
  name: string;
  domain: string;
  url: string;
  category: string;
  summary: string;
  tags: string[];
  accentColor: string;
  highlightMetric: string;
}

export interface MobileAppProject {
  id: string;
  name: string;
  packageId: string;
  playStoreUrl: string;
  category: string;
  applicationCategory: string;
  summary: string;
  tags: string[];
  badgeText: string;
  accentColor: string;
}

/**
 * 1-line configurable Play Store URL for Aarohi Coaching Classes.
 * Replace with the direct Play Store details URL once published:
 * e.g. "https://play.google.com/store/apps/details?id=com.aarohicoaching"
 */
export const aarohiPlayStoreUrl =
  "https://play.google.com/store/search?q=Aarohi+Coaching+Classes&c=apps";

export const WEBSITE_PORTFOLIO: WebsiteProject[] = [
  {
    id: "monaco-marble",
    name: "Monaco Marble",
    domain: "monacomarble.ae",
    url: "https://monacomarble.ae",
    category: "Luxury Architectural Surfaces & Stone (UAE)",
    summary:
      "High-end digital showcase and catalog experience crafted for a premier marble and natural stone brand in the UAE, highlighting luxury aesthetics and B2B/architect inquiries.",
    tags: ["Website Development", "Brand Building", "SEO"],
    accentColor: "#6366F1",
    highlightMetric: "Luxury B2B Showcase",
  },
  {
    id: "krishna-holiday",
    name: "Krishna Holiday",
    domain: "krishnaholiday.in",
    url: "https://krishnaholiday.in",
    category: "Travel & Tour Packages",
    summary:
      "Conversion-focused travel and holiday booking platform featuring curated domestic and international tour itineraries, seasonal packages, and instant trip inquiry flows.",
    tags: ["Website Development", "Booking Flows", "SEO"],
    accentColor: "#06B6D4",
    highlightMetric: "High-Intent Trip Leads",
  },
  {
    id: "rutvi-tours",
    name: "Rutvi Tours",
    domain: "rutvitours.com",
    url: "https://rutvitours.com",
    category: "Travel, Fleet & Tourism Services",
    summary:
      "Modern tour operator website engineered for seamless destination discovery, custom tour planning, and mobile-first traveler engagement.",
    tags: ["Website Development", "Brand Building", "Mobile-First UI"],
    accentColor: "#10B981",
    highlightMetric: "Mobile-First Discovery",
  },
  {
    id: "first-choice-diamond",
    name: "First Choice Diamond",
    domain: "firstchoicediamond.co",
    url: "https://firstchoicediamond.co",
    category: "Fine Jewelry & Diamonds",
    summary:
      "Elegant, high-trust digital storefront and brand showcase built to highlight precision craftsmanship, diamond collections, and customer inquiries.",
    tags: ["Website Development", "Brand Building", "High-Trust UX"],
    accentColor: "#6366F1",
    highlightMetric: "Fine Jewelry Storefront",
  },
];

export const MOBILE_APP_PORTFOLIO: MobileAppProject[] = [
  {
    id: "sudeeksha-coaching",
    name: "Sudeeksha Coaching App",
    packageId: "com.sudeekshacoaching",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.sudeekshacoaching",
    category: "EdTech & Competitive Exam Coaching",
    applicationCategory: "EducationalApplication",
    summary:
      "Full-featured student learning platform enabling batch enrollment, study material access, test series, and seamless mobile learning.",
    tags: ["Application Development", "EdTech", "Test Series", "Video Batches"],
    badgeText: "Live on Play Store",
    accentColor: "#6366F1",
  },
  {
    id: "aarohi-coaching-classes",
    name: "Aarohi Coaching Classes",
    packageId: "com.aarohicoaching",
    playStoreUrl: aarohiPlayStoreUrl,
    category: "EdTech & Institute Management",
    applicationCategory: "EducationalApplication",
    summary:
      "Dedicated coaching institute mobile application connecting students and faculty with structured courses, announcements, and digital assessments.",
    tags: ["Application Development", "EdTech", "Student Portal", "Assessments"],
    badgeText: "Live on Play Store",
    accentColor: "#06B6D4",
  },
  {
    id: "noorani-dairy",
    name: "Noorani Dairy",
    packageId: "noorani.dairy",
    playStoreUrl: "https://play.google.com/store/apps/details?id=noorani.dairy",
    category: "D2C Dairy & Daily Subscription Commerce",
    applicationCategory: "ShoppingApplication",
    summary:
      "Consumer delivery and daily milk/dairy ordering app streamlining recurring subscriptions, wallet management, and doorstep delivery tracking.",
    tags: ["Application Development", "D2C Commerce", "Subscriptions", "Wallet"],
    badgeText: "Live on Play Store",
    accentColor: "#10B981",
  },
  {
    id: "loyal-safar",
    name: "Loyal Safar",
    packageId: "com.loyalsafar",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.loyalsafar",
    category: "Travel, Cab & Mobility Booking",
    applicationCategory: "TravelApplication",
    summary:
      "On-demand travel and ride booking mobile application built for reliable trip scheduling, transparent fares, and smooth customer booking experiences.",
    tags: ["Application Development", "Mobility", "Live Booking", "Android"],
    badgeText: "Live on Play Store",
    accentColor: "#06B6D4",
  },
];
