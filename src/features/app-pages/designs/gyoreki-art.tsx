import { Fish, type FishId, fishNames, type LevelId, levelOrder, levels } from "./gyoreki-fish";

/** レベルと点数を、同じ1尾（マアジ）で見せる。点数が高いほど、札が長くなる。 */
export function LevelLadder() {
  return (
    <ol className="mt-9 flex flex-col gap-2.5 lg:mt-0">
      {levelOrder
        .filter((id) => id !== "none")
        .map((id, index) => (
          <li
            key={id}
            className={`flex h-[72px] items-center gap-3 rounded-gy pr-5 pl-5 text-lp-ink lg:h-24 ${levels[id].bg}`}
            style={{ width: `${79 + index * 7}%` }}
          >
            <span className="font-lp text-[18px] tracking-label lg:text-[21px]">
              {levels[id].name}
            </span>
            <Fish id="0003" small className="ml-auto h-auto w-[72px] lg:w-[124px]" />
            <span className="w-[2.1em] text-right font-lp text-[26px] leading-none whitespace-nowrap lg:text-[34px]">
              {levels[id].points}
              <span className="text-[0.6em]">点</span>
            </span>
          </li>
        ))}
    </ol>
  );
}

/** 魚ごとの経験の一覧。アプリの図鑑と同じく、魚の名前とレベルを札に出す。 */
const records: readonly (readonly [FishId, LevelId])[] = [
  ["0001", "ate"],
  ["0002", "cut"],
  ["0003", "caught"],
  ["0040", "cooked"],
  ["0018", "ate"],
  ["0076", "none"],
];

export function RecordCards() {
  return (
    <div
      aria-hidden="true"
      className="grid h-full grid-cols-3 content-center gap-2 bg-gy-ground px-4 text-gy-ink"
    >
      {records.map(([id, level]) => (
        <span
          key={id}
          className={`flex flex-col items-center rounded-2xl px-1 pt-3 pb-2.5 leading-stack ${levels[level].bg}`}
        >
          <Fish
            id={id}
            small
            className={`h-8 w-[78%] object-contain ${level === "none" ? "opacity-45 grayscale" : ""}`}
          />
          <span className="mt-2 text-[12px] font-bold">{fishNames[id]}</span>
          <span className="text-[12px]">{levels[level].name}</span>
        </span>
      ))}
    </div>
  );
}

/** 収録している魚介の幅を見せる寄せ集め。 */
export function SpeciesCollage() {
  return (
    <div className="relative mx-auto h-full max-w-[420px]">
      <Fish
        id="0101"
        small
        alt={fishNames["0101"]}
        className="absolute top-[7%] left-[5%] h-auto w-[56%]"
      />
      <Fish
        id="0116"
        medium
        alt={fishNames["0116"]}
        className="absolute top-[9%] right-[3%] h-auto w-[35%]"
      />
      <Fish
        id="0128"
        medium
        alt={fishNames["0128"]}
        className="absolute top-[19%] left-[3%] h-auto w-[31%]"
      />
      <Fish
        id="0048"
        small
        alt={fishNames["0048"]}
        className="absolute top-[21%] left-[37%] h-auto w-[25%]"
      />
      <Fish
        id="0119"
        small
        alt={fishNames["0119"]}
        className="absolute top-[53%] left-[3%] h-auto w-[27%]"
      />
      <Fish
        id="0075"
        small
        alt={fishNames["0075"]}
        className="absolute top-[50%] left-[34%] h-auto w-[25%]"
      />
      <Fish
        id="0137"
        small
        alt={fishNames["0137"]}
        className="absolute bottom-[6%] left-[7%] h-auto w-[17%]"
      />
      <Fish
        id="0126"
        medium
        alt={fishNames["0126"]}
        className="absolute bottom-[4%] left-[28%] h-auto w-[30%]"
      />
      <Fish
        id="0154"
        small
        alt={fishNames["0154"]}
        className="absolute right-[21%] bottom-[8%] h-auto w-[18%]"
      />
      <Fish
        id="0111"
        small
        alt={fishNames["0111"]}
        className="absolute right-[1%] bottom-[5%] h-auto w-[21%]"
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
          <span className="block font-lp text-[18px]">{fishNames["0001"]}</span>
          <span className="block text-meta">{levels.ate.name}</span>
        </p>
      </div>
    </div>
  );
}

/** 共有の画像のモザイク。[魚, レベル] を6列で並べる。 */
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
      <div className="absolute inset-0 m-auto flex h-[150px] w-[46%] flex-col items-center justify-center rounded-gy bg-white shadow-gy">
        <img
          src="/lp/gyoreki/logo.png"
          alt=""
          width={1790}
          height={702}
          loading="lazy"
          decoding="async"
          className="h-auto w-[62%]"
        />
        <span className="mt-1 text-[28px] leading-[1.2] font-bold">170点</span>
        <span className="text-[15px] leading-[1.3] font-bold text-lp-sub">96 / 500種</span>
      </div>
    </div>
  );
}
