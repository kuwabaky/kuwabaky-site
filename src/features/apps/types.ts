export type App = {
  name: string;
  /** 名前の下に出す一言 */
  description: string;
  /** このサイトの紹介ページ（src/features/app-pages）。App Store へはそこから進む */
  href: `/apps/${string}/`;
  /** public/ の下の 48px で見せるアイコン（132px の PNG） */
  icon: `/icons/${string}.png`;
};

export type Tool = {
  /** public/icons/mvp/ の下のアイコンのファイル名 */
  slug: string;
  name: string;
  /** App Store での一言とページ。公開されるまでは入れない */
  store?: Pick<App, "description"> & { href: `https://apps.apple.com/${string}` };
};

export type ToolGroup = {
  id: string;
  title: string;
  tools: readonly Tool[];
};
