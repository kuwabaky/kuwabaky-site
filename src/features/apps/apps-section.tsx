import { Section } from "@/shared/ui/section";

import { AppRow } from "./app-row";
import { apps } from "./apps.data";
import { ToolGroups } from "./tool-groups";

export function AppsSection() {
  return (
    <Section id="apps" title="アプリ">
      <ul>
        {apps.map((app) => (
          <AppRow key={app.href} {...app} />
        ))}
      </ul>
      <ToolGroups />
    </Section>
  );
}
