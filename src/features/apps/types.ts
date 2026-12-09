export type App = {
  name: string;
  /** 名前の下に出す一言 */
  description: string;
  /** App Store のページ */
  href: `https://apps.apple.com/${string}`;
  /** public/ の下の 48px で見せるアイコン（132px の PNG） */
  icon: `/icons/${string}.png`;
};
