interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "h-8 w-8" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="clauneck-spectrum"
          x1="4"
          y1="4"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="52%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="11"
        stroke="url(#clauneck-spectrum)"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.05"
      />
      <path
        d="M12 24.5L17.5 14L22.5 21L28 11.5"
        stroke="url(#clauneck-spectrum)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.5 11.5H28V16"
        stroke="#10B981"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="24.5" r="2.2" fill="#6366F1" />
      <circle cx="17.5" cy="14" r="2.2" fill="#06B6D4" />
      <circle cx="22.5" cy="21" r="2.2" fill="#06B6D4" />
      <path
        d="M11 29H29"
        stroke="url(#clauneck-spectrum)"
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
