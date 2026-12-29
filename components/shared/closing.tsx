import { TugLink } from "./tug-link";

/** Last lines of the inner pages. */
export function Closing({ children }: { children: string }): React.ReactElement {
  return (
    <section className="flex flex-wrap items-center justify-between gap-x-12 gap-y-7 bg-night px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <p className="max-w-[22ch] text-balance font-heading text-[clamp(2rem,4.4vw,3.75rem)] font-bold leading-[1.03] tracking-[-0.022em]">
        {children}
      </p>
      <TugLink>Bize yazın</TugLink>
    </section>
  );
}
