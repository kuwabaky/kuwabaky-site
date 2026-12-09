import { GoArrow } from "@/shared/ui/go-arrow";
import { Section } from "@/shared/ui/section";

import { apps } from "./apps.data";

export function AppsSection() {
  return (
    <Section id="apps" title="アプリ">
      <ul className="rows apps">
        {apps.map((app) => (
          <li key={app.href}>
            <a href={app.href}>
              <img src={app.icon} alt="" width={48} height={48} />
              <span className="text">
                <span className="name">{app.name}</span>
                <span className="desc">{app.description}</span>
              </span>
              <GoArrow />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
