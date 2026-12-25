/** 魚歴の紹介ページで使う、魚の絵と段階の定義。 */

/** 絵の大きさ。[元の幅, 元の高さ, 小さい版の幅, 小さい版の高さ] */
const sizes = {
  "0001": [640, 309, 200, 97],
  "0002": [640, 254, 200, 79],
  "0003": [640, 276, 200, 86],
  "0008": [640, 232, 200, 72],
  "0012": [640, 366, 200, 114],
  "0014": [640, 247, 200, 77],
  "0016": [640, 315, 200, 98],
  "0018": [640, 278, 200, 87],
  "0040": [1000, 240, 200, 48],
  "0048": [640, 310, 200, 97],
  "0075": [640, 227, 200, 71],
  "0076": [640, 239, 200, 75],
  "0082": [877, 240, 200, 55],
  "0100": [640, 205, 200, 64],
  "0101": [2073, 196, 320, 30],
  "0111": [640, 272, 200, 85],
  "0116": [640, 577, 200, 180],
  "0119": [647, 240, 200, 74],
  "0126": [640, 388, 200, 121],
  "0128": [640, 387, 200, 121],
  "0137": [640, 574, 200, 179],
  "0154": [640, 348, 200, 109],
} as const;

/** 幅 360px の中くらいの版がある絵（細かくて重いもの）。[幅, 高さ] */
const mediumSizes: Partial<Record<keyof typeof sizes, readonly [number, number]>> = {
  "0116": [360, 325],
  "0126": [360, 218],
  "0128": [360, 218],
};

export type FishId = keyof typeof sizes;

export const fishNames: Record<FishId, string> = {
  "0001": "クロマグロ",
  "0002": "ブリ",
  "0003": "マアジ",
  "0008": "マサバ",
  "0012": "マダイ",
  "0014": "サケ",
  "0016": "ヒラメ",
  "0018": "カツオ",
  "0040": "サンマ",
  "0048": "キンメダイ",
  "0075": "トラフグ",
  "0076": "キアンコウ",
  "0082": "タチウオ",
  "0100": "アユ",
  "0101": "ニホンウナギ",
  "0111": "アオリイカ",
  "0116": "マダコ",
  "0119": "クルマエビ",
  "0126": "イセエビ",
  "0128": "ズワイガニ",
  "0137": "ホタテガイ",
  "0154": "エゾバフンウニ",
};

/** 記録のレベルと、その点数。札の地の色は、アプリのレベルの色に合わせる。 */
export const levels = {
  none: { name: "未経験", points: 0, bg: "bg-gy-none" },
  ate: { name: "食べた", points: 1, bg: "bg-gy-ate" },
  cooked: { name: "調理した", points: 2, bg: "bg-gy-silver" },
  cut: { name: "捌いた", points: 3, bg: "bg-gy-gold" },
  caught: { name: "獲った", points: 4, bg: "bg-gy-rainbow" },
} as const;

export type LevelId = keyof typeof levels;

export const levelOrder: readonly LevelId[] = ["none", "ate", "cooked", "cut", "caught"];

type FishProps = {
  id: FishId;
  /** 幅 200px の小さい版を使う（札の中など、100px くらいまでの大きさ） */
  small?: boolean;
  /** 幅 360px の中くらいの版を使う（ある絵だけ） */
  medium?: boolean;
  /** 最初の画面に出る絵は、遅らせずに読む */
  eager?: boolean;
  /** 名前を読ませる絵だけに入れる。飾りは空のまま */
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
};

/** 魚の絵。幅と高さを入れて、読み込みで位置がずれないようにする。 */
export function Fish({ id, small, medium, eager, alt = "", className, style }: FishProps) {
  const [fullWidth, fullHeight, smallWidth, smallHeight] = sizes[id];
  const mediumSize = medium ? mediumSizes[id] : undefined;
  const [folder, width, height] = small
    ? ["s/", smallWidth, smallHeight]
    : mediumSize
      ? ["m/", ...mediumSize]
      : ["", fullWidth, fullHeight];
  return (
    <img
      src={`/lp/gyoreki/${folder}fish-${id}.webp`}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? undefined : "lazy"}
      decoding="async"
      className={className}
      style={style}
    />
  );
}
