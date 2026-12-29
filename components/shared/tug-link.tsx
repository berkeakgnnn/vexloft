"use client";

import Link from "next/link";

// The main button and the basket are one thing: pointing at the button tugs the rope.
export function TugLink({ children, href = "/iletisim" }: { children: React.ReactNode; href?: string }): React.ReactElement {
  const tug = (): void => {
    window.dispatchEvent(new Event("vexloft:tug"));
  };
  return (
    <Link href={href} onPointerEnter={tug} onFocus={tug} className="btn">
      {children}
    </Link>
  );
}
