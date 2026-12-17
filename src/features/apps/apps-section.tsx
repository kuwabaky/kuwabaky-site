import { GoArrow } from "@/shared/ui/go-arrow";
import { Section } from "@/shared/ui/section";

import { apps } from "./apps.data";

export function AppsSection() {
  return (
    <Section id="apps" title="アプリ">
      <ul>
        {apps.map((app) => (
          <li key={app.href} className="border-b border-line">
            <a
              href={app.href}
              className="group grid grid-cols-[48px_1fr_auto] items-center gap-4 py-4 mobile:py-3.5"
            >
              <img
                src={app.icon}
                alt=""
                width={48}
                height={48}
                className="block size-12 rounded-icon shadow-icon"
              />
              <span className="flex flex-col leading-stack">
                <span className="font-medium group-hover:underline group-hover:decoration-1 group-hover:underline-offset-5">
                  {app.name}
                </span>
                <span className="text-note text-sub">{app.description}</span>
              </span>
              <GoArrow />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
