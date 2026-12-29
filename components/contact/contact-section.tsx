import { LoftPicture } from "@/components/loft/loft-picture";
import { ContactScene } from "./contact-scene";

export function ContactSection({ heading = "h2" }: { heading?: "h1" | "h2" }): React.ReactElement {
  return (
    <ContactScene
      heading={heading}
      dark={<LoftPicture name="gece-kapali" alt="" first={heading === "h1"} />}
      lit={<LoftPicture name="gece" alt="" />}
    />
  );
}
