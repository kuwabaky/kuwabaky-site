export type Faq = {
  question: string;
  answer: string;
};

export type AppPage = {
  /** /apps/<slug>/ の slug。公開したあとは変えない */
  slug: string;
  name: string;
  /** 名前の読み。読み方が分かりにくい名前にだけ入れる */
  reading?: string;
  /** <title> と検索結果の見出し。用途の言葉を入れる */
  title: string;
  /** 何のアプリかを言い切る1〜2文。ページの先頭、description、構造化データで同じ文を使う */
  summary: string;
  icon: `/icons/${string}.png`;
  screens: readonly { src: `/screens/${string}.webp`; alt: string }[];
  /** 画面の代わりに見せる図（680×340） */
  figure?: { src: `/screens/${string}.svg`; alt: string };
  /** 公開中のストアだけを入れる */
  stores: readonly { label: string; href: `https://${string}` }[];
  /** こんなときに（用途） */
  uses: readonly string[];
  features: readonly { title: string; text: string }[];
  /** 料金、対応 OS など。ストアの表示と食い違わせない */
  facts: readonly { label: string; value: string }[];
  faqs: readonly Faq[];
  privacyHref?: `/privacy/${string}/`;
  schema: {
    type: "MobileApplication" | "VideoGame" | "SoftwareApplication";
    category: string;
    operatingSystem: string;
  };
};
