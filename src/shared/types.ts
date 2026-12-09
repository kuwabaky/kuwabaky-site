/** 1本のパスで描く SVG のアイコン。width と height は、元のマークアップの値を文字のまま持つ。 */
export type SvgIcon = {
  viewBox: string;
  path: string;
  width?: `${number}`;
  height?: `${number}`;
};

export type SnsLink = {
  /** aria-label と title に出す名前 */
  label: string;
  href: `https://${string}`;
  icon: SvgIcon;
};
