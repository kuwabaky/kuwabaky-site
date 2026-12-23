import { Section } from "@/shared/ui/section";

import { ExtensionRow } from "./extension-row";
import { extensions } from "./extensions.data";

export function ExtensionsSection() {
  return (
    <Section id="extensions" title="ブラウザ拡張機能">
      <ul>
        {extensions.map((extension) => (
          <ExtensionRow key={extension.name} {...extension} />
        ))}
      </ul>
    </Section>
  );
}
