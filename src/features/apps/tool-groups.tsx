import { AppRow } from "./app-row";
import { toolGroups } from "./tools.data";
import type { Tool } from "./types";

const tools = toolGroups.flatMap((group) => group.tools);
const iconOf = (tool: Tool) => `/icons/mvp/${tool.slug}.svg` as const;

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
 * 単機能の生活ツール。公開中の物を上の行で見せ、その下に全部を分類ごとに並べる。
 * 分類の中は、アイコンと名前を5つずつ（スマホでは2つずつ）並べる。
 */
export function ToolGroups() {
  return (
    <section aria-labelledby="tools" className="pt-14">
      <div className="border-b border-line pb-4">
        <h3 id="tools" className="font-medium">
          生活ツール {tools.length}本
        </h3>
        <p className="text-note text-sub">
          ひとつの用途に絞った小さなアプリです。順次公開しています。
        </p>
      </div>
      <ul>
        {tools.map(
          (tool) =>
            tool.store && (
              <AppRow key={tool.slug} name={tool.name} icon={iconOf(tool)} {...tool.store} />
            ),
        )}
      </ul>
      <p className="pt-6 text-note text-sub">色の薄いアプリは準備中です。</p>
      {toolGroups.map((group) => (
        <section key={group.id} aria-labelledby={`tools-${group.id}`} className="pt-7">
          <h4 id={`tools-${group.id}`} className="pb-3 text-note text-sub">
            {group.title}
          </h4>
          <ul className="grid grid-cols-5 gap-x-4 gap-y-5 mobile:grid-cols-2 mobile:gap-x-3 mobile:gap-y-3.5">
            {group.tools.map((tool) => (
              <ToolItem key={tool.slug} tool={tool} />
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
