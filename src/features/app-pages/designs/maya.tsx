import { type SealColor, seals } from "./maya-seals";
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
  "--lp-ground": "#fdf6ec",
  "--lp-ink": "#1f2b47",
  "--lp-sub": "#5a6075",
  "--lp-card": "#ffffff",
  "--lp-line": "#e8dac5",
  "--lp-accent": "#1f2b47",
  "--lp-on-accent": "#ffffff",
  "--lp-mark": "#c2492f",
  "--lp-radius": "20px",
} as const;

/** 紋章の4色。印は、地の上で読める色にする。 */
const tones: Record<SealColor, { ground: string; mark: string; cell: string }> = {
  red: { ground: "bg-[#c2492f]", mark: "stroke-white", cell: "#c2492f" },
  white: { ground: "bg-white", mark: "stroke-[#1f2b47]", cell: "#ffffff" },
  blue: { ground: "bg-[#2e5f93]", mark: "stroke-white", cell: "#2e5f93" },
  yellow: { ground: "bg-[#efb63c]", mark: "stroke-[#1f2b47]", cell: "#efb63c" },
};

function SealMark({ index, className }: { index: number; className: string }) {
  const seal = seals[index];
  const tone = tones[seal.color];
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full shadow-[0_2px_8px_#1f2b4733] ${tone.ground} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`size-[62%] fill-none stroke-2 ${tone.mark}`}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={seal.path} />
      </svg>
    </span>
  );
}

/** 20の紋章の輪。地平線から昇る太陽のように、上の半分だけを見せて、ゆっくり回す。 */
function SunDial() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[212px] max-w-[760px] overflow-hidden sm:h-[330px] lg:h-[400px]"
    >
      <div className="absolute top-3 left-1/2 aspect-square w-[min(430px,96vw)] -translate-x-1/2 sm:w-[620px] lg:w-[760px]">
        <span className="absolute inset-[-6%] rounded-full bg-[radial-gradient(#ffe7a6,#ffcf8a66_48%,transparent_70%)]" />
        <span className="absolute inset-[19%] rounded-full bg-[linear-gradient(#ffdf7e,#f08a4b_52%)]" />
        <div className="absolute inset-0 motion-safe:animate-lp-spin motion-safe:[animation-duration:240s]">
          {seals.map((seal, index) => (
            <span
              key={seal.name}
              className="absolute inset-0"
              style={{ rotate: `${index * 18 - 45}deg` }}
            >
              <SealMark
                index={index}
                className="mx-auto size-[44px] sm:size-[68px] lg:size-[86px]"
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** 260日の表。縦が20の紋章、横が13の音で、アプリの表と同じ並び。1日だけ、今日の印を付ける。 */
const markedDay = 116;

function Tzolkin() {
  return (
    <svg
      viewBox="-24 -18 286 420"
      role="img"
      aria-label="260日のツォルキン表。20の紋章が、赤、白、青、黄の4色で並び、1つの日に印が付いている"
      className="mx-auto w-full max-w-[330px] lg:max-w-[370px]"
    >
      {seals.map((seal, row) => (
        <path
          key={seal.name}
          d={seal.path}
          transform={`translate(-22 ${row * 20 + 2}) scale(.68)`}
          className="fill-none stroke-white/80 stroke-2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {Array.from({ length: 260 }, (_, day) => {
        const row = day % 20;
        const x = Math.floor(day / 20) * 20 + 1;
        const y = row * 20 + 1;
        const tone = (day % 13) + 1;
        const marked = day === markedDay;
        return (
          <g key={day}>
            <rect
              x={x}
              y={y}
              width="18"
              height="18"
              rx="4"
              fill={tones[seals[row].color].cell}
              opacity={marked ? 1 : 0.62}
            />
            <text
              x={x + 9}
              y={y + 12.8}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill={["white", "yellow"].includes(seals[row].color) ? "#1f2b47" : "#ffffff"}
            >
              {tone}
            </text>
          </g>
        );
      })}
      <rect
        x={Math.floor(markedDay / 20) * 20 - 1}
        y={(markedDay % 20) * 20 - 1}
        width="22"
        height="22"
        rx="6"
        className="fill-none stroke-white stroke-3"
      />
    </svg>
  );
}

const artGround = "flex h-full items-center justify-center bg-[#f7ead6]";

/** できることの絵（ウィジェット、カレンダー、ツォルキン表、日記）。データの並びと同じ。 */
const featureArt = [
  <div key="widget" aria-hidden="true" className={artGround}>
    <span className="flex size-[156px] flex-col items-center justify-center rounded-[34px] bg-white shadow-lp">
      <SealMark index={16} className="size-16" />
      <span className="mt-2 font-lp text-[22px] leading-none">KIN 117</span>
      <span className="mt-2 text-note leading-none font-bold">赤い地球・音13</span>
    </span>
  </div>,
  <div key="calendar" aria-hidden="true" className={artGround}>
    <span className="grid w-[270px] grid-cols-7 gap-1.5 rounded-2xl bg-white p-3 shadow-lp">
      {Array.from({ length: 21 }, (_, day) => (
        <span
          key={day}
          className={`flex flex-col items-center gap-1 rounded-lg py-1 text-tiny leading-none font-bold ${day === 10 ? "bg-lp-ink text-white" : ""}`}
        >
          {day + 1}
          <SealMark index={(day + 6) % 20} className="size-5 shadow-none ring-1 ring-lp-line" />
        </span>
      ))}
    </span>
  </div>,
  <div key="tzolkin" aria-hidden="true" className={artGround}>
    <span className="grid w-[250px] grid-cols-9 gap-1">
      {Array.from({ length: 54 }, (_, cell) => (
        <span
          key={cell}
          className={`aspect-square rounded-md ${tones[seals[Math.floor(cell / 9)].color].ground} ${
            cell === 22 ? "ring-3 ring-lp-ink" : cell === 42 ? "ring-3 ring-lp-mark" : "opacity-55"
          }`}
        />
      ))}
    </span>
  </div>,
  <div key="diary" aria-hidden="true" className={artGround}>
    <span className="block w-[250px] rounded-2xl bg-white p-4 shadow-lp">
      <span className="flex items-center gap-3">
        <SealMark index={9} className="size-11 ring-1 ring-lp-line" />
        <span className="font-lp text-[18px] leading-none">KIN 110</span>
      </span>
      {[100, 88, 62].map((width) => (
        <span
          key={width}
          className="mt-3.5 block h-2 rounded-full bg-lp-line"
          style={{ width: `${width}%` }}
        />
      ))}
    </span>
  </div>,
];

/** マヤ暦カレンダーの紹介ページ。夜明けの空に、20の紋章の輪が昇る。 */
export function MayaDesign({ page }: DesignProps) {
  const { pitch } = page;
  return (
    <LpRoot slug={page.slug} theme={theme}>
      <header className="bg-[linear-gradient(180deg,#1f2b47_0,#4b4a72_34%,#b86a6d_62%,#f2a65f_82%,#fbd58c)] text-white">
        <Wrap className="flex flex-col items-center pt-6 text-center">
          <h1 className="flex flex-col items-center">
            <NameTag page={page} />
            <span className="mt-7 block font-lp text-[clamp(38px,10.8vw,72px)] leading-[1.35]">
              <Lines lines={pitch.headline} />
            </span>
          </h1>
          <p className="mt-4 max-w-[29em]">{pitch.lead}</p>
          <StoreButtons
            page={page}
            className="mt-7 justify-center"
            buttonClassName="rounded-full bg-white text-lp-ink"
          />
          <Points page={page} className="mt-4 justify-center [--lp-mark:#ffe08a]" />
        </Wrap>
        <div className="mt-10">
          <SunDial />
        </div>
      </header>

      <section className="bg-lp-ink py-20 text-white lg:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-center">
          <div>
            <Heading>{pitch.signature.heading}</Heading>
            <p className="mt-3 mb-8 text-[#ccd2e4]">{pitch.signature.text}</p>
            <Tzolkin />
          </div>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-3 sm:grid-cols-4 lg:gap-y-5">
            {seals.map((seal, index) => (
              <li
                key={seal.name}
                className="flex items-center gap-2.5 text-note leading-[1.4] sm:flex-col sm:text-center"
              >
                <SealMark index={index} className="size-11 sm:size-16" />
                {seal.name}
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <Wrap>
        <section className="py-20 lg:py-28">
          <Heading className="mb-8">{pitch.headings.uses}</Heading>
          <ul className="grid gap-3 md:grid-cols-2 lg:gap-4">
            {page.uses.map((use, index) => (
              <li key={use} className="flex items-center gap-4 rounded-lp bg-white p-4">
                <SealMark index={[19, 0, 6, 9][index]} className="size-14 ring-1 ring-lp-line" />
                <p className="leading-stack font-bold">{use}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pb-20 lg:pb-28">
          <Heading className="mb-8">{pitch.steps.heading}</Heading>
          <Steps page={page} />
        </section>

        <section className="pb-20 lg:pb-28">
          <Heading className="mb-4">{pitch.headings.features}</Heading>
          <p className="mb-8 max-w-about text-lp-sub">{page.summary}</p>
          <Features
            page={page}
            art={featureArt}
            artClassName="h-[210px]"
            itemClassName="overflow-hidden rounded-lp border-t-6 bg-lp-card [&:nth-child(1)]:border-[#c2492f] [&:nth-child(2)]:border-[#cfc6b8] [&:nth-child(3)]:border-[#2e5f93] [&:nth-child(4)]:border-[#efb63c]"
          />
        </section>

        <section className="pb-20 lg:pb-28">
          <Heading className="mb-8 text-center">{pitch.headings.screens}</Heading>
          <Screens page={page} />
        </section>

        <FactsAndFaqs page={page} className="pb-20 lg:pb-28" />
      </Wrap>

      <section className="bg-[linear-gradient(180deg,#fdf6ec,#fbd58c_30%,#f2a65f)] pt-16 pb-6">
        <Wrap>
          <div aria-hidden="true" className="mb-8 flex justify-center gap-3">
            {[16, 17, 18, 19].map((index) => (
              <SealMark key={index} index={index} className="size-14" />
            ))}
          </div>
          <div className="[--lp-mark:#1f2b47]">
            <Closing page={page} />
          </div>
        </Wrap>
      </section>
    </LpRoot>
  );
}
