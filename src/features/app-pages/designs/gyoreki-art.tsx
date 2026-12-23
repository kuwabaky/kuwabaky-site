import { Fish, type FishId, fishNames, type LevelId, levelOrder, levels } from "./gyoreki-fish";

/** 最初の画面の図鑑。[魚, 段階] を左上から4列で並べる。 */
const wall: readonly (readonly [FishId, LevelId])[] = [
  ["0001", "ate"],
  ["0002", "cut"],
  ["0076", "none"],
  ["0008", "cooked"],
  ["0012", "caught"],
  ["0014", "ate"],
  ["0048", "cooked"],
  ["0016", "none"],
  ["0018", "cut"],
  ["0040", "ate"],
  ["0075", "none"],
  ["0116", "ate"],
  ["0119", "cooked"],
  ["0128", "ate"],
  ["0100", "caught"],
  ["0111", "none"],
];

/** 色が付く順。札の並びとずらして、ぽつぽつと記録が増えるように見せる。 */
const wallOrder = [3, 0, 9, 1, 6, 4, 2, 5, 8, 7, 10, 11, 12, 13, 14, 15];

/**
 * 図鑑の札の壁。記録した魚の札は、最初は未経験の灰色で、順に段階の色が付く（1回だけ）。
 * 動きを減らす設定では、色の付いた状態で止まっている。
 */
export function ZukanWall() {
  return (
    <ul className="absolute top-[-16px] left-1/2 grid w-[470px] -translate-x-1/2 -rotate-6 grid-cols-4 gap-2.5 md:w-[820px] md:gap-4 lg:top-[-30px] lg:left-[46%] lg:w-[760px] lg:gap-4">
      {wall.map(([id, level], index) => {
        const recorded = level !== "none";
        const delay = { animationDelay: `${0.5 + wallOrder[index] * 0.14}s` };
        return (
          <li
            key={id}
            className={`relative aspect-[10/11] overflow-hidden rounded-2xl text-gy-ink shadow-gy lg:rounded-gy ${levels[level].bg}`}
          >
            {recorded && (
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gy-none opacity-0 motion-safe:animate-gy-veil"
                style={delay}
              />
            )}
            <Fish
              id={id}
              small
              eager={index < 12}
              className={`relative mx-auto mt-[12%] h-[44%] w-[80%] object-contain ${
                recorded ? "motion-safe:animate-gy-ink" : "opacity-45 grayscale"
              }`}
              style={recorded ? delay : undefined}
            />
            <span className="relative mt-[4%] block text-center text-tiny leading-[1.35] font-bold lg:text-note">
              {fishNames[id]}
            </span>
            <span className="relative block text-center text-[10px] leading-[1.4] lg:text-meta">
              <span className={recorded ? "motion-safe:animate-gy-show" : undefined} style={delay}>
                {levels[level].name}
              </span>
              {recorded && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 motion-safe:animate-gy-veil"
                  style={delay}
                >
                  {levels.none.name}
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** 5段階を、同じ1尾（マアジ）で見せる。段階が上がるほど、札が長くなる。 */
export function LevelLadder() {
  return (
    <ol className="flex h-full flex-col justify-center gap-2 px-5">
      {levelOrder.map((id, index) => (
        <li
          key={id}
          className={`flex h-[46px] items-center justify-between rounded-2xl pr-3 pl-4 text-gy-ink ${levels[id].bg}`}
          style={{ width: `${72 + index * 7}%` }}
        >
          <span className="font-gy text-[16px] font-black tracking-label">{levels[id].name}</span>
          <Fish
            id="0003"
            small
            className={`h-auto w-[78px] ${id === "none" ? "opacity-45 grayscale" : ""}`}
          />
        </li>
      ))}
    </ol>
  );
}

/** 収録している魚介の幅を見せる寄せ集め。画面に入ると色が付く。 */
export function SpeciesCollage() {
  return (
    <div className="relative mx-auto h-full max-w-[420px]">
      <Fish
        id="0101"
        small
        alt={fishNames["0101"]}
        className="absolute top-[7%] left-[5%] h-auto w-[56%] gy-tint"
      />
      <Fish
        id="0116"
        medium
        alt={fishNames["0116"]}
        className="absolute top-[9%] right-[3%] h-auto w-[35%] gy-tint"
      />
      <Fish
        id="0128"
        medium
        alt={fishNames["0128"]}
        className="absolute top-[19%] left-[3%] h-auto w-[31%] gy-tint"
      />
      <Fish
        id="0048"
        small
        alt={fishNames["0048"]}
        className="absolute top-[21%] left-[37%] h-auto w-[25%] gy-tint"
      />
      <Fish
        id="0119"
        small
        alt={fishNames["0119"]}
        className="absolute top-[53%] left-[3%] h-auto w-[27%] gy-tint"
      />
      <Fish
        id="0075"
        small
        alt={fishNames["0075"]}
        className="absolute top-[50%] left-[34%] h-auto w-[25%] gy-tint"
      />
      <Fish
        id="0137"
        small
        alt={fishNames["0137"]}
        className="absolute bottom-[6%] left-[7%] h-auto w-[17%] gy-tint"
      />
      <Fish
        id="0126"
        medium
        alt={fishNames["0126"]}
        className="absolute bottom-[4%] left-[28%] h-auto w-[30%] gy-tint"
      />
      <Fish
        id="0154"
        small
        alt={fishNames["0154"]}
        className="absolute right-[21%] bottom-[8%] h-auto w-[18%] gy-tint"
      />
      <Fish
        id="0111"
        small
        alt={fishNames["0111"]}
        className="absolute right-[1%] bottom-[5%] h-auto w-[21%] gy-tint"
      />
    </div>
  );
}

/** 呼び名での検索を見せる絵。説明の文と同じ内容なので、読み上げからは外す。 */
export function SearchSketch() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col justify-center px-6 text-gy-ink">
      <div className="flex h-12 items-center gap-2.5 rounded-full bg-gy-ground px-4 ring-1 ring-gy-line">
        <svg viewBox="0 0 20 20" className="size-5 fill-none stroke-gy-teal stroke-[2.4]">
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="m13 13 4.5 4.5" strokeLinecap="round" />
        </svg>
        <span className="font-bold">ホンマグロ</span>
        <span className="h-5 w-0.5 rounded-full bg-gy-teal" />
      </div>
      <svg
        viewBox="0 0 20 28"
        className="mx-auto my-2 h-7 w-5 fill-none stroke-gy-teal stroke-[2.4]"
      >
        <path d="M10 2v22m-7-7 7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="flex items-center gap-4 rounded-gy bg-gy-ate px-5 py-4">
        <Fish id="0001" small className="h-auto w-[118px]" />
        <p className="leading-stack">
          <span className="block font-gy text-[18px] font-black">{fishNames["0001"]}</span>
          <span className="block text-meta">{levels.ate.name}</span>
        </p>
      </div>
    </div>
  );
}

/** 共有の画像のモザイク。[魚, 段階] を6列で並べる。 */
const mosaic: readonly (readonly [FishId, LevelId])[] = [
  ["0001", "ate"],
  ["0018", "ate"],
  ["0002", "cut"],
  ["0003", "ate"],
  ["0008", "cooked"],
  ["0014", "ate"],
  ["0012", "ate"],
  ["0048", "cut"],
  ["0016", "none"],
  ["0040", "ate"],
  ["0075", "none"],
  ["0100", "caught"],
  ["0082", "ate"],
  ["0076", "none"],
  ["0101", "ate"],
  ["0111", "cooked"],
  ["0116", "ate"],
  ["0119", "cut"],
  ["0126", "none"],
  ["0128", "ate"],
  ["0137", "cut"],
  ["0154", "ate"],
  ["0003", "caught"],
  ["0012", "cooked"],
];

/** 画像で共有を見せる絵。記録を1枚にまとめた形を、札のモザイクで表す。 */
export function ShareMosaic() {
  return (
    <div aria-hidden="true" className="relative flex h-full items-center px-5">
      <div className="grid w-full grid-cols-6 gap-1.5">
        {mosaic.map(([id, level], index) => (
          <span
            key={index}
            className={`flex aspect-[5/4] items-center justify-center rounded-lg ${levels[level].bg}`}
          >
            <Fish
              id={id}
              small
              className={`max-h-[70%] w-[80%] object-contain ${level === "none" ? "opacity-45 grayscale" : ""}`}
            />
          </span>
        ))}
      </div>
      <div className="absolute inset-0 m-auto flex h-[52%] w-[50%] items-center justify-center rounded-gy bg-white/90 shadow-gy">
        <img
          src="/lp/gyoreki/logo.png"
          alt=""
          width={1790}
          height={702}
          loading="lazy"
          decoding="async"
          className="h-auto w-[72%]"
        />
      </div>
    </div>
  );
}

/** 見出しの上に置く、5段階の色の点。 */
export function LevelDots({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex gap-1.5 ${className}`}>
      {levelOrder.map((id) => (
        <span key={id} className={`size-2.5 rounded-full ring-1 ring-gy-ink/10 ${levels[id].bg}`} />
      ))}
    </span>
  );
}
