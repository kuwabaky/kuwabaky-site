export type Faq = {
  question: string;
  answer: string;
};

/** 紹介ページの訴求の文。見出し、手順、区切りの見出しをここにまとめ、デザインの中に書かない。 */
export type Pitch = {
  /** 名前に添える、用途の言葉（h1 に入る）。検索で使われる言葉にする */
  tagline: string;
  /** 使ったあとの気持ちや結果を言う見出し。1行ずつ入れる */
  headline: readonly string[];
  /** 見出しを受ける2文まで。機能を並べない */
  lead: string;
  /** ボタンのそばに置く、始めやすさの事実（無料、会員登録なし など） */
  points: readonly string[];
  /** そのアプリらしさを1つの絵で見せる節 */
  signature: { heading: string; text: string };
  steps: { heading: string; items: readonly { title: string; text: string }[] };
  headings: { uses: string; features: string; facts: string; faqs: string; screens?: string };
  /** ページの終わりの呼びかけ。1行ずつ入れる */
  closing: readonly string[];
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
  pitch: Pitch;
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
