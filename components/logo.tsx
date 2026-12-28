interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

interface LogoMarkProps {
  // "light" = on dark backgrounds, "dark" = on light backgrounds
  variant?: "light" | "dark";
  className?: string;
}

const inkColor = { light: "#fffaf0", dark: "#1b1260" } as const;

// Brand mark: a V whose arms hold a lit, raised floor (the "loft"). Same
// outlines as the YouTube, Instagram and TikTok profile picture; the source is
// marka/logo/sekil.json in the vexloft-studio repo.
export function LogoMark({
  variant = "dark",
  className,
}: LogoMarkProps): React.ReactElement {
  return (
    <svg
      viewBox="-108 -95 216 190"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fill={inkColor[variant]}
        d="M-103.20 -84.98Q-108.00 -95.00 -96.89 -95.00L-72.41 -95.00Q-68.00 -95.00 -66.10 -91.02L-23.90 -2.98Q-22.00 1.00 -17.59 1.00L17.59 1.00Q22.00 1.00 23.90 -2.98L66.10 -91.02Q68.00 -95.00 72.41 -95.00L96.89 -95.00Q108.00 -95.00 103.20 -84.98L18.90 91.02Q17.00 95.00 12.59 95.00L-12.59 95.00Q-17.00 95.00 -18.90 91.02Z"
      />
      <path
        fill="#ff9a1f"
        d="M-22.48 5.00Q-22.80 5.00 -22.93 4.70L-33.48 -18.80Q-33.80 -19.50 -33.03 -19.50L33.03 -19.50Q33.80 -19.50 33.48 -18.80L22.93 4.70Q22.80 5.00 22.48 5.00Z"
      />
    </svg>
  );
}

// The mark is the first letter of the name, so only "exloft" is drawn as text.
// Screen readers and crawlers get the full word.
export function Logo({ variant = "dark", className = "" }: LogoProps) {
  return (
    <span
      className={`inline-flex items-baseline font-extrabold leading-none text-[1.95rem] tracking-[-0.035em] ${className}`}
      style={{
        color: inkColor[variant],
        fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif",
      }}
    >
      <span className="sr-only">Vexloft</span>
      <LogoMark variant={variant} className="h-[0.735em] w-auto -mr-[0.035em]" />
      <span aria-hidden="true">exloft</span>
    </span>
  );
}
