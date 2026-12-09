import { Section } from "@/shared/ui/section";
import { SvgIcon } from "@/shared/ui/svg-icon";

import { techStack } from "./tech-stack.data";

export function TechStackSection() {
  return (
    <Section id="tech" title="技術スタック">
      <ul className="tech">
        {techStack.map((tech) => (
          <li key={tech.name}>
            <SvgIcon icon={tech.icon} />
            <span>{tech.name}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
