import type { Metadata } from "next";
import Link from "next/link";

import { rootMetadata } from "@/shared/metadata";
import { Lead } from "@/shared/ui/lead";
import { Section } from "@/shared/ui/section";

import { AppRow } from "./app-row";
import { toolGroups } from "./tools.data";
import type { Tool } from "./types";

const tools = toolGroups.flatMap((group) => group.tools);
const iconOf = (tool: Tool) => `/icons/mvp/${tool.slug}.svg` as const;

const title = "生活ツール";
const description =
  "単機能のアプリをたくさん出しているのは、需要調査のためです。どんなアプリにインプレッションが集まり、求められ、ダウンロードや課金につながるのか。自分のアプリとして実際にリリースし、その数字をもとに、伸びたアプリに時間をかけたり、次に作るアプリのヒントにしたりしています。";
const path = "/apps/";

export const toolsDirectoryMetadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { ...rootMetadata.openGraph, url: path, title, description },
  twitter: { ...rootMetadata.twitter, title, description },
};

/** 一覧の1つ。公開前のアプリはアイコンを薄くし、リンクにしない。 */
function ToolItem({ tool }: { tool: Tool }) {
  const content = (
    <>
      <img
        src={iconOf(tool)}
        alt=""
        width={44}
        height={44}
        loading="lazy"
        className={`block size-11 shrink-0 rounded-icon shadow-icon ${tool.store ? "" : "opacity-40"}`}
      />
      <span className="text-tiny leading-stack tracking-normal text-balance wrap-anywhere group-hover:underline group-hover:underline-offset-4 mobile:text-meta">
        {tool.name}
        {!tool.store && <span className="sr-only">（準備中）</span>}
      </span>
    </>
  );
  const layout =
    "flex flex-col items-center gap-1.5 text-center mobile:flex-row mobile:gap-2.5 mobile:text-left";

  return (
    <li>
      {tool.store ? (
        <a href={tool.store.href} className={`group font-medium ${layout}`}>
          {content}
        </a>
      ) : (
        <div className={`text-sub ${layout}`}>{content}</div>
      )}
    </li>
  );
}

/**
 * 生活ツールのページ（/apps/）の中身。公開中の物を上の行で見せ、その下に全部を分類ごとに並べる。
 * 分類の中は、アイコンと名前を5つずつ（スマホでは2つずつ）並べる。
 */
export function ToolsDirectory() {
  return (
    <>
      <Lead lines={[title]} />
      <p className="mb-12 max-w-about text-sub mobile:mb-8">{description}</p>
      <Section id="released" title="公開中">
        <ul>
          {tools.map(
            (tool) =>
              tool.store && (
                <AppRow key={tool.slug} name={tool.name} icon={iconOf(tool)} {...tool.store} />
              ),
          )}
        </ul>
      </Section>
      <Section id="all" title={`すべてのツール ${tools.length}本`}>
        <p className="pt-6 text-note text-sub">色の薄いアプリは準備中です。</p>
        {toolGroups.map((group) => (
          <section key={group.id} aria-labelledby={`tools-${group.id}`} className="pt-8">
            <h3 id={`tools-${group.id}`} className="pb-3 text-note font-medium">
              {group.title}
            </h3>
            <ul className="grid grid-cols-5 gap-x-4 gap-y-5 mobile:grid-cols-2 mobile:gap-x-3 mobile:gap-y-3.5">
              {group.tools.map((tool) => (
                <ToolItem key={tool.slug} tool={tool} />
              ))}
            </ul>
          </section>
        ))}
      </Section>
      <p className="mb-16 text-note text-sub">
        <Link
          href="/"
          prefetch={false}
          className="underline decoration-line underline-offset-4 hover:decoration-ink"
        >
          トップページへ
        </Link>
      </p>
    </>
  );
}
