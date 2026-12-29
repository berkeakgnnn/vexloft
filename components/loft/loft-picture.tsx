const widths = { genis: [1440, 1920, 2880], dik: [750, 1080, 1290] } as const;

/**
 * Ready-made sizes from scripts/cephe/paketle.py. The water canvas reads the
 * very same file, so this is a plain <picture> and not next/image.
 */
function srcSet(name: string, shape: keyof typeof widths, type: "avif" | "webp"): string {
  return widths[shape].map((w) => `/giris/${name}-${shape}-${w}.${type} ${w}w`).join(", ");
}

interface LoftPictureProps {
  name: "giris" | "gece" | "gece-kapali";
  alt: string;
  first?: boolean; // the first thing on the page: load it before anything else
  className?: string;
}

export function LoftPicture({ name, alt, first = false, className = "" }: LoftPictureProps): React.ReactElement {
  return (
    <picture>
      <source media="(min-aspect-ratio: 11/10)" type="image/avif" srcSet={srcSet(name, "genis", "avif")} sizes="100vw" />
      <source media="(min-aspect-ratio: 11/10)" type="image/webp" srcSet={srcSet(name, "genis", "webp")} sizes="100vw" />
      <source type="image/avif" srcSet={srcSet(name, "dik", "avif")} sizes="100vw" />
      <img
        src={`/giris/${name}-dik-1080.webp`}
        srcSet={srcSet(name, "dik", "webp")}
        sizes="100vw"
        alt={alt}
        fetchPriority={first ? "high" : "auto"}
        loading={first ? "eager" : "lazy"}
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover object-[50%_44%] land:object-[88%_50%] ${className}`}
      />
    </picture>
  );
}
