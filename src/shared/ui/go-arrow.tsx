type Props = {
  /** 行の中での置き場所（グリッドの列と行）。 */
  className?: string;
};

/** 行の右端の矢印。行（group）に乗ると右へ動き、濃くなる。 */
export function GoArrow({ className = "" }: Props) {
  return (
    <span
      className={`text-note text-sub transition-[color,translate] group-hover:translate-x-0.75 group-hover:text-ink ${className}`}
      aria-hidden="true"
    >
      →
    </span>
  );
}
