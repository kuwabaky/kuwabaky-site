import { SvgIcon } from "@/shared/ui/svg-icon";

import { browserIcons } from "./extensions.data";
import type { Extension } from "./types";

/** 拡張機能の1行。行き先がブラウザごとに違うので、行ではなく、ロゴと名前をそれぞれリンクにする。 */
export function ExtensionRow({ name, description, href, icon, stores }: Extension) {
  return (
    <li className="grid grid-cols-[48px_1fr] items-center gap-x-4 border-b border-line pt-4 pb-2 mobile:pt-3.5">
      <img
        src={icon}
        alt=""
        width={48}
        height={48}
        className="block size-12 rounded-icon shadow-icon"
      />
      <span className="flex flex-col leading-stack">
        <a
          href={href}
          className="font-medium underline-offset-5 hover:underline hover:decoration-1"
        >
          {name}
        </a>
        <span className="text-note text-sub">{description}</span>
      </span>
      <ul className="col-start-2 mt-1 flex flex-wrap gap-x-5 mobile:col-span-2 mobile:col-start-1">
        {stores.map(({ browser, href }) => (
          <li key={browser}>
            <a
              href={href}
              aria-label={`${name}（${browser} 版）`}
              className="inline-flex min-h-11 items-center gap-1.5 text-note underline-offset-4 hover:underline"
            >
              <SvgIcon icon={browserIcons[browser]} className="size-4.5 fill-current" />
              {browser}
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}
