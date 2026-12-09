import Link from "next/link";

import { GoArrow } from "./go-arrow";

export type LinkRow = {
  title: string;
  /** 右に薄く出す一言（スマホでは名前の下） */
  label: string;
  href: string;
};

/** 名前、一言、矢印を1行に並べたリンクの一覧。スマホでは一言を名前の下に回す。 */
export function LinkRows({ rows }: { rows: readonly LinkRow[] }) {
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.href} className="border-b border-line">
          <Link
            href={row.href}
            className="group grid grid-cols-[13em_1fr_auto] items-center gap-4 py-5 mobile:grid-cols-[1fr_auto] mobile:gap-y-0.5 mobile:py-4.5"
          >
            <span className="font-medium group-hover:underline group-hover:decoration-1 group-hover:underline-offset-5">
              {row.title}
            </span>
            <span className="text-sub mobile:col-1 mobile:row-2 mobile:text-note">{row.label}</span>
            <GoArrow className="mobile:col-2 mobile:row-[1/span_2]" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
