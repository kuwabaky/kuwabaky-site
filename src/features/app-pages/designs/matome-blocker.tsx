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
  Steps,
  StoreButtons,
  Wrap,
} from "./parts";

const theme = {
  "--lp-ground": "#fff5fa",
  "--lp-ink": "#2b0a1e",
  "--lp-sub": "#6d4a5e",
  "--lp-card": "#ffffff",
  "--lp-line": "#f0cfdf",
  "--lp-accent": "#c4116b",
  "--lp-on-accent": "#ffffff",
  "--lp-mark": "#c4116b",
  "--lp-radius": "18px",
  // 極太の字体は小さい字がつぶれるので、小さい見出しは端末の太字で出す
  "--lp-title-font": "var(--font-sans)",
} as const;

function Shield({ className }: { className: string }) {
  return (
    <img
      src="/lp/matome-blocker/shield.webp"
      alt=""
      width={313}
      height={361}
      decoding="async"
      className={`h-auto ${className}`}
    />
  );
}

/** 掲示板のまとめ記事のような、レスの並び。文は読ませず、行の形だけで見せる。 */
function Post({ rows, className = "" }: { rows: readonly number[]; className?: string }) {
  return (
    <span className={`block rounded-lg bg-white p-3 ${className}`}>
      <span className="mb-2 flex gap-1.5">
        <span className="h-2 w-4 rounded-full bg-[#2f7d4a]" />
        <span className="h-2 w-14 rounded-full bg-[#9fc7ad]" />
        <span className="h-2 w-10 rounded-full bg-[#dcd2d8]" />
      </span>
      {rows.map((width, index) => (
        <span
          key={index}
          className={`mt-1.5 block h-2.5 rounded-full ${index === 1 ? "bg-[#d9465c]" : "bg-[#6b5a64]"}`}
          style={{ width: `${width}%` }}
        />
      ))}
    </span>
  );
}

const stream: readonly { rows: readonly number[]; place: string }[] = [
  { rows: [80, 56], place: "top-0 left-[4%] w-[44%] -rotate-6" },
  { rows: [70, 88], place: "top-[4%] right-[3%] w-[42%] rotate-5" },
  { rows: [90, 40], place: "top-[25%] left-[-6%] w-[42%] rotate-3" },
  { rows: [60, 84], place: "top-[21%] left-[34%] w-[40%] -rotate-3" },
  { rows: [84, 60], place: "top-[30%] right-[-7%] w-[38%] -rotate-6" },
];

/** 流れ込むレスを、盾が受け止める。盾の下は静かになる。 */
function ShieldScene() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[400px] w-full max-w-[460px] lg:h-[560px]"
    >
      <div className="absolute -inset-x-6 top-0 h-[72%] [mask-image:linear-gradient(#000_30%,transparent_92%)]">
        {stream.map(({ rows, place }) => (
          <span key={place} className={`absolute ${place}`}>
            <Post rows={rows} className="shadow-lp" />
          </span>
        ))}
      </div>
      <span className="absolute inset-x-[-12%] bottom-[-8%] h-[74%] bg-[radial-gradient(#ff5fa8,transparent_66%)] opacity-60" />
      <span className="absolute top-[48%] left-1/2 h-1.5 w-[116%] -translate-x-1/2 bg-linear-to-r from-transparent via-white to-transparent" />
      <Shield className="absolute bottom-0 left-1/2 w-[56%] -translate-x-1/2 drop-shadow-[0_24px_30px_#3a0422aa]" />
    </div>
  );
}

/** 検索からタップ、止まるまでの3こま。 */
function StopFlow() {
  const frame =
    "relative flex h-[250px] flex-col overflow-hidden rounded-[22px] bg-white p-4 shadow-lp";
  const arrow = (
    <svg
      viewBox="0 0 24 24"
      className="mx-auto size-8 rotate-90 fill-none stroke-white stroke-3 md:rotate-0 md:self-center"
    >
      <path d="M4 12h15m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  return (
    <div
      aria-hidden="true"
      className="mx-auto mt-10 grid max-w-[320px] gap-3 md:max-w-none md:grid-cols-[1fr_32px_1fr_32px_1fr]"
    >
      <div className={frame}>
        <span className="flex h-9 items-center gap-2 rounded-full bg-[#f3ecf0] px-3">
          <svg viewBox="0 0 20 20" className="size-4 fill-none stroke-lp-sub stroke-2">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="m13 13 4 4" strokeLinecap="round" />
          </svg>
          <span className="h-2.5 w-24 rounded-full bg-[#b9a5b0]" />
        </span>
        {[82, 68, 90].map((width) => (
          <span key={width} className="mt-5 block">
            <span className="block h-3 rounded-full bg-[#3b5fb5]" style={{ width: `${width}%` }} />
            <span className="mt-2 block h-2 w-full rounded-full bg-[#e6dde2]" />
          </span>
        ))}
      </div>
      {arrow}
      <div className={frame}>
        <span className="relative mt-3 rounded-xl bg-[#ffe3ef] p-3 ring-2 ring-lp-accent">
          <span className="block h-3 w-[82%] rounded-full bg-[#3b5fb5]" />
          <span className="mt-2 block h-2 w-full rounded-full bg-[#e0c4d1]" />
          <svg
            viewBox="0 0 32 40"
            className="absolute right-6 -bottom-9 w-10 fill-white stroke-lp-ink stroke-2"
          >
            <path
              d="M11 22V6a3 3 0 0 1 6 0v11l8 2c3 1 4 3 3 6l-2 8c-1 3-3 5-6 5h-4c-3 0-4-1-6-4l-6-9c-2-3 2-6 4-4z"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="mt-12 block h-3 w-[70%] rounded-full bg-[#c9d3ec]" />
        <span className="mt-2 block h-2 w-full rounded-full bg-[#eee7eb]" />
        <span className="mt-5 block h-3 w-[86%] rounded-full bg-[#c9d3ec]" />
      </div>
      {arrow}
      <div
        className={`${frame} items-center justify-center bg-linear-to-b from-[#ffe9f3] to-white`}
      >
        <Shield className="w-[92px]" />
        <span className="mt-4 text-[17px] font-bold text-lp-ink">ブロックしました</span>
        <span className="mt-2 rounded-full bg-lp-accent px-8 py-1.5 text-note font-bold">
          閉じる
        </span>
      </div>
    </div>
  );
}

/** 5個のコードのうち、正解は1個だけ。 */
function CodeSlips() {
  return (
    <div aria-hidden="true" className="flex h-full items-center justify-center gap-2 bg-[#ffe3ef]">
      {[-8, 5, -3, 7, -5].map((tilt, index) => (
        <span
          key={tilt}
          className="flex h-[118px] w-12 flex-col items-center justify-center gap-1.5 rounded-lg bg-white shadow-lp"
          style={{ rotate: `${tilt}deg` }}
        >
          {[0, 1, 2, 3, 4, 5].map((digit) => (
            <span
              key={digit}
              className={`size-2 rounded-full ${index === 3 ? "bg-lp-accent" : "bg-[#d8c3cd]"}`}
            />
          ))}
        </span>
      ))}
    </div>
  );
}

const featureArt = [
  <div key="block" aria-hidden="true" className="relative h-full bg-[#ffe3ef]">
    <Post rows={[80, 50]} className="absolute top-8 left-[10%] w-[46%] -rotate-5 opacity-45" />
    <Post rows={[66, 86]} className="absolute bottom-7 left-[16%] w-[46%] rotate-4 opacity-45" />
    <Shield className="absolute top-1/2 right-[12%] w-[104px] -translate-y-1/2" />
  </div>,
  <div
    key="unknown"
    aria-hidden="true"
    className="flex h-full items-center justify-center bg-[#ffe3ef]"
  >
    <span className="relative w-[58%]">
      <Post rows={[86, 60, 74]} className="shadow-lp" />
      <svg
        viewBox="0 0 60 60"
        className="absolute -right-8 -bottom-7 w-[92px] fill-white/50 stroke-lp-accent stroke-5"
      >
        <circle cx="25" cy="25" r="18" />
        <path d="m39 39 15 15" strokeLinecap="round" />
      </svg>
    </span>
  </div>,
  <CodeSlips key="codes" />,
  <div
    key="time"
    aria-hidden="true"
    className="relative flex h-full items-end justify-center gap-3 bg-[#ffe3ef] px-8 pb-8"
  >
    <span className="absolute top-5 left-6 rounded-full bg-white px-3 py-0.5 text-note font-bold text-lp-accent">
      今週の守った時間
    </span>
    {[34, 52, 44, 70, 62, 84, 100].map((height, index) => (
      <span
        key={height}
        className={`w-7 rounded-t-lg ${index === 6 ? "bg-lp-accent" : "bg-[#f09cc3]"}`}
        style={{ height: `${height * 0.62}%` }}
      />
    ))}
  </div>,
];

/** 「こんなときに」の印（見るのをやめる、検索、登録の一覧、解除）。 */
const useIcons = [
  "M3 12c4-6.5 14-6.5 18 0-4 6.5-14 6.5-18 0M4 20 20 4",
  "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M15.5 15.5 21 21",
  "M4 6h.01M9 6h11M4 12h.01M9 12h11M4 18h.01M9 18h6",
  "M5 11h14v9H5zM8 11V7a4 4 0 0 1 7.6-1.7",
] as const;

/** まとめサイトブロッカーの紹介ページ。押し寄せるレスを、盾が止める。 */
export function MatomeBlockerDesign({ page }: DesignProps) {
  const { pitch } = page;
  return (
    <LpRoot slug={page.slug} theme={theme}>
      <header className="overflow-hidden bg-[linear-gradient(165deg,#e8277f_0,#b30d60_48%,#5c0737)] text-white [--lp-mark:#ffd9e9]">
        <Wrap className="pt-6 pb-12 lg:grid lg:min-h-[720px] lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-8 lg:pb-16">
          <div>
            <h1>
              <NameTag page={page} />
              <span className="mt-6 block font-lp text-[clamp(39px,11.4vw,62px)] leading-[1.28]">
                <Lines lines={pitch.headline} />
              </span>
            </h1>
            <p className="mt-4 max-w-[28em]">{pitch.lead}</p>
            <StoreButtons
              page={page}
              className="mt-6"
              buttonClassName="rounded-xl bg-white text-[#a30b57]"
            />
            <Points page={page} className="mt-4" />
          </div>
          <div className="mt-10 lg:mt-0">
            <ShieldScene />
          </div>
        </Wrap>
      </header>

      <Wrap>
        <section className="py-20 lg:py-28">
          <Heading className="mb-8">{pitch.headings.uses}</Heading>
          <ul className="grid gap-3 md:grid-cols-2 lg:gap-4">
            {page.uses.map((use, index) => (
              <li
                key={use}
                className="flex items-center gap-4 rounded-lp bg-white p-4 shadow-[0_0_0_1px_var(--lp-line)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-10 shrink-0 rounded-full bg-[#ffe3ef] fill-none stroke-lp-accent stroke-2 p-2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={useIcons[index]} />
                </svg>
                <p className="leading-stack font-bold">{use}</p>
              </li>
            ))}
          </ul>
        </section>
      </Wrap>

      <section className="bg-lp-ink py-20 text-white lg:py-28">
        <Wrap>
          <Heading className="md:text-center">{pitch.signature.heading}</Heading>
          <p className="mx-auto mt-3 max-w-[36em] text-[#e9cfdc]">{pitch.signature.text}</p>
          <StopFlow />
        </Wrap>
      </section>

      <Wrap>
        <section className="py-20 lg:py-28">
          <Heading className="mb-4">{pitch.headings.features}</Heading>
          <p className="mb-8 max-w-about text-lp-sub">{page.summary}</p>
          <Features page={page} art={featureArt} artClassName="h-[200px]" />
        </section>
        <section className="pb-20 lg:pb-28">
          <Heading className="mb-8">{pitch.steps.heading}</Heading>
          <Steps page={page} />
        </section>
        <FactsAndFaqs page={page} className="pb-20 lg:pb-28" />
      </Wrap>

      <section className="bg-[linear-gradient(165deg,#e8277f_0,#b30d60_48%,#5c0737)] pt-16 pb-6 text-white [--lp-mark:#ffd9e9]">
        <Wrap>
          <Shield className="mx-auto mb-8 w-[120px]" />
          <Closing
            page={page}
            buttonClassName="rounded-xl bg-white text-[#a30b57]"
            titleClassName="text-[clamp(24px,6.7vw,44px)] leading-[1.45]"
          />
        </Wrap>
      </section>
    </LpRoot>
  );
}
