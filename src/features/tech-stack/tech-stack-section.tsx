import { Section } from "@/shared/ui/section";
import { SvgIcon } from "@/shared/ui/svg-icon";

import { techStack } from "./tech-stack.data";

export function TechStackSection() {
  return (
    <Section id="tech" title="技術スタック">
      <ul className="flex flex-wrap justify-center gap-y-8 pt-8">
        {techStack.map((tech) => (
          <li
            key={tech.name}
            className="group flex shrink-0 grow-0 basis-1/6 flex-col items-center gap-2.5 mobile:basis-1/3"
          >
            <SvgIcon
              icon={tech.icon}
              className="size-6.5 fill-ink opacity-78 transition-opacity group-hover:opacity-100"
            />
            <span className="text-tiny tracking-label whitespace-nowrap text-sub">{tech.name}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
