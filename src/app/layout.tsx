import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { LoadingBar } from "@/components/LoadingBar";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default:
      "Clauneck Technologies | Web & App Development | Digital AI Marketing | Surat",
    template: "%s | Clauneck Technologies",
  },
  description:
    "Clauneck Technologies - Professional website development, application development, and digital AI marketing services in Surat, Gujarat. Your digital growth partner.",
  keywords: [
    "website development Surat",
    "app development Gujarat",
    "digital marketing agency",
    "AI marketing",
    "web design company",
    "software development",
  ],
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "Clauneck Technologies | Digital Growth Partner",
    description:
      "Professional web development, app development & AI marketing services in Surat",
    type: "website",
    url: "https://claunecktechnologies.com",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <LoadingBar />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
