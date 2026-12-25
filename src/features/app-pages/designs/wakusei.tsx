import type { CSSProperties, ReactNode } from "react";

import {
  Closing,
  type DesignProps,
  FactsAndFaqs,
  Features,
  Heading,
  Lines,
  LpRoot,
  NameTag,
  Points,
  Screens,
  Steps,
  StoreButtons,
  Wrap,
} from "./parts";

const theme = {
  "--lp-ground": "#140b33",
  "--lp-ink": "#ffffff",
  "--lp-sub": "#cfc6ee",
  "--lp-card": "#241653",
  "--lp-line": "#43347c",
  "--lp-accent": "#ffd257",
  "--lp-on-accent": "#33184f",
  "--lp-mark": "#ffd257",
} as const;

/** 進化の順。face は、240px の絵の中で惑星の本体が占める幅。 */
const planets = [
  { id: "pluto", name: "冥王星", face: 88 },
  { id: "moon", name: "月", face: 100 },
  { id: "mercury", name: "水星", face: 110 },
  { id: "mars", name: "火星", face: 120 },
  { id: "venus", name: "金星", face: 130 },
  { id: "earth", name: "地球", face: 140 },
  { id: "neptune", name: "海王星", face: 152 },
  { id: "uranus", name: "天王星", face: 162 },
  { id: "saturn", name: "土星", face: 192 },
  { id: "jupiter", name: "木星", face: 182 },
  { id: "sun", name: "太陽", face: 238 },
] as const;

type PlanetId = (typeof planets)[number]["id"];

/** 惑星の絵。size は本体の見た目の幅（枠の幅に対する %、または px）。 */
function Planet({
  id,
  size,
  eager,
  className = "",
}: {
  id: PlanetId;
  size: number;
  eager?: boolean;
  className?: string;
}) {
  const { face } = planets.find((planet) => planet.id === id)!;
  return (
    <span
      className={`relative block shrink-0 ${className}`}
      style={{ width: size, height: size } as CSSProperties}
    >
      <img
        src={`/lp/wakusei/${id}.webp`}
        alt=""
        width={240}
        height={240}
        loading={eager ? undefined : "lazy"}
        decoding="async"
        className="absolute top-1/2 left-1/2 max-w-none -translate-1/2"
        style={{ width: (size * 240) / face, height: "auto" }}
      />
    </span>
  );
}

const arrow = "fill-none stroke-lp-mark stroke-3 [stroke-linecap:round] [stroke-linejoin:round]";

/** 星空。小さな光を、同じ模様のくり返しで置く。 */
const starfield =
  "bg-[radial-gradient(circle_at_20%_30%,#fff_0_1px,transparent_1.6px),radial-gradient(circle_at_70%_12%,#ffe9a8_0_1.4px,transparent_2px),radial-gradient(circle_at_88%_64%,#fff_0_1px,transparent_1.6px),radial-gradient(circle_at_42%_82%,#b9a8ff_0_1.4px,transparent_2px)] bg-size-[270px_310px]";

/** 太陽のまわりを回る惑星。軌道ごとに回し、惑星は逆に回して顔の向きを保つ。 */
const orbits: readonly {
  inset: string;
  seconds: number;
  on: readonly [PlanetId, number, string][];
}[] = [
  {
    inset: "inset-[25%]",
    seconds: 46,
    on: [
      ["mars", 34, "top-[4%] left-[18%]"],
      ["moon", 24, "right-[2%] bottom-[24%]"],
    ],
  },
  {
    inset: "inset-[11%]",
    seconds: 80,
    on: [
      ["earth", 52, "top-[10%] right-[6%]"],
      ["pluto", 24, "right-[20%] bottom-[2%]"],
      ["venus", 42, "top-[52%] left-[-5%]"],
    ],
  },
  {
    inset: "inset-[-5%]",
    seconds: 130,
    on: [
      ["saturn", 88, "right-[2%] bottom-[10%]"],
      ["neptune", 58, "top-[7%] left-[12%]"],
    ],
  },
];

function SolarSystem() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-[min(100%,400px)] md:w-[460px] lg:w-[540px]"
    >
      <span className="absolute inset-[14%] rounded-full bg-[radial-gradient(#ff9d3c99,#8a3fd055_52%,transparent_70%)]" />
      {/* 投げ入れて、同じ惑星に合体させるところ */}
      <svg viewBox="0 0 100 100" className={`absolute inset-0 z-10 ${arrow} stroke-[1.1]!`}>
        <path d="M19 88Q30 84 36.5 74m-5.5 2.3 5.5-2.3 1.400 5.800" />
      </svg>
      <span className="absolute bottom-[4%] left-[7%]">
        <Planet id="mercury" size={46} eager />
      </span>
      <span className="absolute bottom-[27%] left-[36%]">
        <Planet id="mercury" size={46} eager />
      </span>
      <span className="absolute inset-0 m-auto flex size-[104px] items-center justify-center lg:size-[136px]">
        <Planet id="sun" size={104} eager className="lg:scale-130" />
      </span>
      {orbits.map(({ inset, seconds, on }) => (
        <div
          key={inset}
          className={`absolute rounded-full border border-dashed border-white/25 motion-safe:animate-lp-spin ${inset}`}
          style={{ animationDuration: `${seconds}s` }}
        >
          {on.map(([id, size, place]) => (
            <span
              key={id}
              className={`absolute motion-safe:animate-lp-unspin ${place}`}
              style={{ animationDuration: `${seconds}s` }}
            >
              <Planet id={id} size={size} eager />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** 進化の渦。外側の冥王星から、内側の太陽へ向かう。[中心の左, 中心の上, 本体の幅] */
const spiral = [
  [12, 7, 26],
  [32, 5, 31],
  [53, 6, 36],
  [74, 9, 42],
  [90, 22, 46],
  [90, 41, 54],
  [86, 63, 62],
  [66, 82, 70],
  [34, 86, 94],
  [15, 62, 86],
  [44, 45, 138],
] as const;

function Evolution() {
  return (
    <ol className="relative mx-auto mt-10 aspect-[10/12] w-full max-w-[420px] lg:max-w-[520px]">
      <svg
        viewBox="0 0 100 120"
        aria-hidden="true"
        className="absolute inset-0 size-full fill-none stroke-white/30"
        strokeWidth=".7"
        strokeDasharray="1.6 2"
      >
        <path d="M12 8C40 3 70 4 84 16C98 30 96 60 88 76C78 98 52 106 34 103C14 100 8 84 14 70C18 60 30 56 44 54" />
      </svg>
      {planets.map((planet, index) => {
        const [left, top, size] = spiral[index];
        return (
          <li
            key={planet.id}
            className="absolute flex -translate-1/2 flex-col items-center"
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            <Planet id={planet.id} size={size} />
            <span className="mt-1 text-meta leading-none font-bold whitespace-nowrap">
              {planet.name}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** 遊び方の絵（投げる、合体、あふれる）。手順の並びと同じ。 */
const stepArt: readonly ReactNode[] = [
  <div key="throw" aria-hidden="true" className="relative mb-5 h-[150px]">
    <svg viewBox="0 0 280 150" className={`absolute inset-0 mx-auto h-full ${arrow}`}>
      <circle cx="200" cy="76" r="62" strokeDasharray="5 8" className="stroke-white/35 stroke-2" />
      <path d="M70 116Q112 100 146 90m-14-6 14 6-9 12" />
    </svg>
    <span className="absolute top-[88px] left-[calc(50%-112px)]">
      <Planet id="mars" size={44} />
    </span>
    <span className="absolute top-[44px] left-[calc(50%+28px)]">
      <Planet id="earth" size={62} />
    </span>
  </div>,
  <div
    key="merge"
    aria-hidden="true"
    className="mb-5 flex h-[150px] items-center justify-center gap-3"
  >
    <span className="flex">
      <Planet id="earth" size={58} className="translate-x-1.5" />
      <Planet id="earth" size={58} className="-translate-x-1.5" />
    </span>
    <svg viewBox="0 0 34 20" className={`w-8 ${arrow}`}>
      <path d="M3 10h26m-7-7 7 7-7 7" />
    </svg>
    <Planet id="neptune" size={84} />
  </div>,
  <div key="over" aria-hidden="true" className="relative mb-5 h-[150px] overflow-hidden">
    <span className="absolute top-3 left-1/2 size-[210px] -translate-x-1/2 rounded-full border-2 border-dashed border-[#ff7a90]" />
    <Planet id="jupiter" size={84} className="absolute! top-[56px] left-[calc(50%-78px)]" />
    <Planet id="uranus" size={70} className="absolute! top-[78px] left-[calc(50%+4px)]" />
    <Planet id="moon" size={34} className="absolute! top-0 left-[calc(50%+34px)]" />
  </div>,
];

/** わくせいゲームの紹介ページ。宇宙の中を下りていき、冥王星から太陽までの進化を渦で見せる。 */
export function WakuseiDesign({ page }: DesignProps) {
  const { pitch } = page;
  return (
    <LpRoot
      slug={page.slug}
      theme={theme}
      className="bg-[linear-gradient(180deg,#2a1068_0,#140b33_900px,#1c1052_60%,#3b1673)]"
    >
      <div>
        <header className="mx-auto max-w-[1120px] pt-6 lg:grid lg:min-h-[720px] lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-10">
          <div className="px-6 lg:px-0">
            <h1>
              <NameTag page={page} />
              <span className="mt-5 block font-lp text-[clamp(44px,12.4vw,76px)] leading-[1.24] text-lp-mark">
                <Lines lines={pitch.headline} />
              </span>
            </h1>
            <p className="mt-4 max-w-[28em]">{pitch.lead}</p>
            <StoreButtons page={page} className="mt-6" />
            <Points page={page} className="mt-4" />
          </div>
          <div className={`mt-10 px-4 pb-14 lg:mt-0 lg:px-0 lg:py-10 ${starfield}`}>
            <SolarSystem />
          </div>
        </header>

        <Wrap>
          <section className="py-16 lg:py-24">
            <Heading className="text-center">{pitch.signature.heading}</Heading>
            <p className="mx-auto mt-3 max-w-[32em] text-lp-sub md:text-center">
              {pitch.signature.text}
            </p>
            <Evolution />
          </section>
        </Wrap>
      </div>
      <Wrap>
        <section className="py-16 lg:py-24">
          <Heading className="mb-8">{pitch.steps.heading}</Heading>
          <Steps page={page} art={stepArt} />
        </section>

        <section className="py-16 lg:py-24">
          <Heading className="mb-8">{pitch.headings.uses}</Heading>
          <ul className="grid gap-4 md:grid-cols-2">
            {page.uses.map((use, index) => (
              <li
                key={use}
                className={`flex items-center gap-4 ${index % 2 ? "flex-row-reverse" : ""}`}
              >
                <Planet
                  id={(["mercury", "venus", "uranus", "jupiter"] as const)[index]}
                  size={60}
                />
                <p className="rounded-lp bg-white px-5 py-4 leading-stack font-bold text-[#2a1068]">
                  {use}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="py-16 lg:py-24">
          <Heading className="mb-4">{pitch.headings.features}</Heading>
          <p className="mb-8 max-w-about text-lp-sub">{page.summary}</p>
          <Features page={page} />
        </section>

        <section className="py-16 lg:py-24">
          <Heading className="mb-8 text-center">{pitch.headings.screens}</Heading>
          <Screens page={page} />
        </section>

        <FactsAndFaqs page={page} className="py-16 lg:py-24" />

        <section className="pt-10 pb-8">
          <div aria-hidden="true" className="mb-8 flex items-end justify-center gap-3">
            <Planet id="moon" size={40} />
            <Planet id="mars" size={54} />
            <Planet id="sun" size={128} />
            <Planet id="earth" size={62} />
            <Planet id="pluto" size={36} />
          </div>
          <Closing page={page} />
        </section>
      </Wrap>
    </LpRoot>
  );
}
