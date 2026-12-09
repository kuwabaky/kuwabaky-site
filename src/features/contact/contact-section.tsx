import { LinkRows } from "@/shared/ui/link-rows";
import { Section } from "@/shared/ui/section";

import { contactItems } from "./contact.data";

export function ContactSection() {
  return (
    <Section id="contact" title="お問い合わせ">
      <LinkRows rows={contactItems} />
    </Section>
  );
}
