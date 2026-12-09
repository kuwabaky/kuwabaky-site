import { GoArrow } from "@/shared/ui/go-arrow";
import { Section } from "@/shared/ui/section";

import { contactItems } from "./contact.data";

export function ContactSection() {
  return (
    <Section id="contact" title="お問い合わせ">
      <ul className="rows">
        {contactItems.map((item) => (
          <li key={item.href}>
            <a href={item.href}>
              <span className="name">{item.title}</span>
              <span className="desc">{item.label}</span>
              <GoArrow />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
