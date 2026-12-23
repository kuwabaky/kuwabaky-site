import Link from "next/link";

import { GoArrow } from "@/shared/ui/go-arrow";
import { Section } from "@/shared/ui/section";

import { AppRow } from "./app-row";
import { apps } from "./apps.data";

export function AppsSection() {
  return (
    <Section id="apps" title="アプリ">
      <ul>
        {apps.map((app) => (
          <AppRow key={app.href} {...app} />
        ))}
      </ul>
      <Link
        href="/apps/"
        prefetch={false}
        className="group mt-3 inline-flex min-h-11 items-center gap-1.5 text-note text-sub underline-offset-4 hover:text-ink hover:underline"
      >
        そのほかの生活ツール <GoArrow />
      </Link>
    </Section>
  );
}
