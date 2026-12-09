export type ContactItem = {
  title: string;
  /** 右に薄く出す宛先 */
  label: string;
  href: `mailto:${string}`;
};
