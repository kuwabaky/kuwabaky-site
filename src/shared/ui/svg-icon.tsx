import type { SvgIcon as SvgIconData } from "../types";

/** 飾りの SVG。名前は隣の文字か aria-label で伝えるので、読み上げから外す。 */
export function SvgIcon({ icon }: { icon: SvgIconData }) {
  return (
    <svg viewBox={icon.viewBox} width={icon.width} height={icon.height} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}
