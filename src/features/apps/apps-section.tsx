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
      <section id="support" aria-labelledby="coffee" className="mt-8 scroll-mt-12">
        <h3 id="coffee" className="flex flex-wrap items-center gap-x-2 font-medium">
          <span aria-hidden="true">☕</span>
          コーヒー1杯で開発を応援する
          <span lang="en" className="text-note font-normal text-sub">
            Buy me a coffee
          </span>
        </h3>
        <a
          href="https://note.com/kuwabaky/n/n2bb3d1ebb333"
          className="group mt-2 flex items-center justify-between gap-4 py-2"
          rel="noreferrer"
        >
          <span className="flex flex-col leading-stack">
            <span className="group-hover:underline group-hover:underline-offset-5">
              note の記事末尾からチップを送る
            </span>
            <span lang="en" className="text-note text-sub">
              Sign in to note and leave a tip at the end of the article.
            </span>
          </span>
          <GoArrow />
        </a>
        <p className="mt-3 flex flex-wrap items-center gap-x-5 text-note">
          <span className="text-sub">
            フォロー <span lang="en">/ Follow</span>
          </span>
          <a
            href="https://ko-fi.com/kuwabaky"
            rel="noreferrer"
            className="py-2 underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            Ko-fi
          </a>
          <a
            href="https://buymeacoffee.com/kuwabaky"
            rel="noreferrer"
            className="py-2 underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            Buy Me a Coffee
          </a>
        </p>
      </section>
    </Section>
  );
}
