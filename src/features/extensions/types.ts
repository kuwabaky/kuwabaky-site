export type BrowserName = "Chrome" | "Edge" | "Firefox" | "Safari";

export type Extension = {
  name: string;
  /** 名前の下に出す一言 */
  description: string;
  /** このサイトの紹介ページ（src/features/app-pages） */
  href: `/apps/${string}/`;
  /** public/ の下の 48px で見せるアイコン（132px の PNG） */
  icon: `/icons/${string}.png`;
  /** 公開中のストアだけを、ブラウザごとに入れる */
  stores: readonly { browser: BrowserName; href: `https://${string}` }[];
};
