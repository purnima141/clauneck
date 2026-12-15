import Image from "next/image";
import { SITE_CONFIG } from "@/data/site-content";

interface BrandMarkProps {
  className?: string;
  priority?: boolean;
}

export function BrandMark({
  className = "h-24 w-auto",
  priority = false,
}: BrandMarkProps) {
  return (
    <span className="inline-flex items-center overflow-hidden rounded-xl transition-colors [html[data-theme='light']_&]:bg-[#0B0D13] [html[data-theme='light']_&]:px-3 [html[data-theme='light']_&]:py-0.5">
      <Image
        src="/images/logo.png"
        alt={SITE_CONFIG.companyName}
        width={360}
        height={202}
        priority={priority}
        className={`-my-3 object-contain brightness-110 contrast-105 ${className}`}
      />
    </span>
  );
}
