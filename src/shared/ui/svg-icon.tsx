import type { SvgIcon as SvgIconData } from "../types";

type Props = {
  icon: SvgIconData;
  className?: string;
};

/** 飾りの SVG。名前は隣の文字か aria-label で伝えるので、読み上げから外す。 */
export function SvgIcon({ icon, className }: Props) {
  return (
    <svg
      viewBox={icon.viewBox}
      width={icon.width}
      height={icon.height}
      className={className}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}
