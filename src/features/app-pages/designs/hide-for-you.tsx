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
  "--lp-ground": "#d9f7e8",
  "--lp-ink": "#1f2523",
  "--lp-sub": "#46534e",
  "--lp-card": "#ffffff",
  "--lp-line": "#1f252333",
  "--lp-accent": "#1f2523",
  "--lp-on-accent": "#ffffff",
  "--lp-mark": "#0c7a50",
  "--lp-radius": "26px",
} as const;

const box = "border-[3px] border-lp-ink bg-lp-card";
const button = "rounded-full bg-lp-accent text-lp-on-accent";

/** アイコンの生き物。タブの上に乗って、おすすめを隠す。 */
function Mascot({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 200 150"
      aria-hidden="true"
      className={`fill-white stroke-lp-ink ${className}`}
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M34 66C24 48 6 54 9 72c1 8 8 11 14 11-9 4-13 14-7 22 8 10 24 4 25-10" />
      <path d="M40 78C42 34 88 8 132 16c40 7 58 38 52 70-7 38-52 56-92 50-34-5-54-26-52-58Z" />
      <path d="M94 96c10 12 30 12 40-2" fill="none" />
      <circle cx="74" cy="78" r="5" className="fill-lp-ink" stroke="none" />
      <circle cx="152" cy="68" r="5" className="fill-lp-ink" stroke="none" />
    </svg>
  );
}

const faces = ["bg-[#ffd36e]", "bg-[#8fc7ff]", "bg-[#ffa8b8]", "bg-[#c6b4ff]"] as const;

/** 投稿の行。だれかの投稿には見せず、色と線の形だけで表す。 */
function PostRow({ index, noisy = false }: { index: number; noisy?: boolean }) {
  return (
    <span className="flex gap-3 border-t-2 border-lp-ink/12 px-4 py-3.5">
      <span
        className={`size-9 shrink-0 rounded-full ${noisy ? "bg-[#d5d9d7]" : faces[index % faces.length]}`}
      />
      <span className="flex-1 pt-1">
        <span className={`block h-2.5 w-20 rounded-full ${noisy ? "bg-[#c3c9c6]" : "bg-lp-ink"}`} />
        <span
          className={`mt-2.5 block h-2 rounded-full ${noisy ? "bg-[#dfe3e1]" : "bg-[#a9b5b0]"}`}
          style={{ width: `${[92, 74, 86, 60][index % 4]}%` }}
        />
      </span>
    </span>
  );
}

function Tab({ label, active, hidden }: { label: string; active?: boolean; hidden?: boolean }) {
  return (
    <span
      className={`relative flex flex-1 items-center justify-center py-3 text-note font-bold ${
        hidden
          ? "m-1.5 rounded-xl border-2 border-dashed border-lp-ink/35 py-1.5! text-lp-ink/45 line-through"
          : ""
      }`}
    >
      {label}
      {active && <span className="absolute bottom-0 h-1 w-14 rounded-full bg-lp-mark" />}
    </span>
  );
}

/** 最初の画面の絵。生き物が「おすすめ」のタブの上に座って隠している。 */
function HeroTimeline() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[400px] pt-[108px] lg:max-w-[440px]"
    >
      <Mascot className="absolute top-0 left-[6%] w-[42%]" />
      <div className={`overflow-hidden rounded-lp ${box}`}>
        <span className="flex">
          <Tab label="おすすめ" hidden />
          <Tab label="フォロー中" active />
        </span>
        {[0, 1, 2, 3].map((index) => (
          <PostRow key={index} index={index} />
        ))}
      </div>
    </div>
  );
}

/** 使う前と、使ったあと。 */
function Compare() {
  const label = "mb-3 inline-block rounded-full px-4 py-1 text-note font-bold";
  return (
    <div className="mx-auto mt-10 grid max-w-[860px] gap-8 md:grid-cols-2">
      <div>
        <p className={`bg-[#c8d1cd] ${label}`}>使う前</p>
        <div aria-hidden="true" className={`overflow-hidden rounded-lp opacity-80 ${box}`}>
          <span className="flex">
            <Tab label="おすすめ" active />
            <Tab label="フォロー中" />
          </span>
          <PostRow index={0} noisy />
          <PostRow index={1} noisy />
          <PostRow index={2} />
          <span className="m-3 block rounded-2xl bg-[#eef1ef] p-4">
            <span className="block text-note font-bold">トレンド</span>
            {[70, 52, 64].map((width) => (
              <span
                key={width}
                className="mt-2.5 block h-2.5 rounded-full bg-[#aab4b0]"
                style={{ width: `${width}%` }}
              />
            ))}
          </span>
        </div>
      </div>
      <div>
        <p className={`bg-lp-ink text-white ${label}`}>使ったあと</p>
        <div aria-hidden="true" className="relative">
          <div className={`overflow-hidden rounded-lp ${box}`}>
            <span className="flex">
              <Tab label="フォロー中" active />
            </span>
            {[2, 0, 1, 3].map((index) => (
              <PostRow key={index} index={index} />
            ))}
            <span className="m-3 flex h-11 items-center gap-2 rounded-full bg-[#eef1ef] px-4">
              <svg viewBox="0 0 20 20" className="size-4 fill-none stroke-lp-ink stroke-2">
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="m13 13 4 4" strokeLinecap="round" />
              </svg>
              <span className="text-note text-lp-sub">検索</span>
            </span>
          </div>
          <Mascot className="absolute -right-2 -bottom-20 w-[30%]" />
        </div>
      </div>
    </div>
  );
}

/** Hide For You の紹介ページ。アイコンの生き物が、おすすめを隠してくれる。 */
export function HideForYouDesign({ page }: DesignProps) {
  const { pitch } = page;
  return (
    <LpRoot slug={page.slug} theme={theme}>
      <Wrap>
        <header className="pt-6 pb-20 lg:grid lg:min-h-[720px] lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-10">
          <div>
            <h1>
              <NameTag page={page} />
              <span className="mt-6 block font-lp text-[clamp(36px,10.3vw,56px)] leading-[1.34]">
                <Lines lines={pitch.headline} />
              </span>
            </h1>
            <p className="mt-4 max-w-[28em]">{pitch.lead}</p>
            <StoreButtons
              page={page}
              className="mt-6"
              buttonClassName={`px-5! mobile:px-4!  mobile:text-[15px] ${button}`}
            />
            <Points page={page} className="mt-4" />
          </div>
          <div className="mt-10 lg:mt-0">
            <HeroTimeline />
          </div>
        </header>
      </Wrap>

      <section className="rounded-t-[44px] bg-white py-20 lg:py-28">
        <Wrap>
          <Heading className="text-center">{pitch.signature.heading}</Heading>
          <p className="mx-auto mt-3 max-w-[34em] text-lp-sub md:text-center">
            {pitch.signature.text}
          </p>
          <Compare />
        </Wrap>
      </section>

      <section className="bg-white pb-24 lg:pb-32">
        <Wrap>
          <Heading className="mb-8">{pitch.headings.uses}</Heading>
          <ul className="flex flex-col gap-3">
            {page.uses.map((use, index) => (
              <li
                key={use}
                className={`w-fit max-w-[88%] rounded-[24px] px-5 py-3.5 leading-stack font-bold ${
                  index % 2 ? "self-end rounded-br-md bg-lp-ground" : "rounded-bl-md bg-[#fff0c9]"
                }`}
              >
                {use}
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <Wrap>
        <section className="py-20 lg:py-28">
          <Heading className="mb-8">{pitch.steps.heading}</Heading>
          <Steps page={page} itemClassName={`rounded-lp p-6 ${box}`} />
        </section>
        <section className="pb-20 lg:pb-28">
          <Heading className="mb-4">{pitch.headings.features}</Heading>
          <p className="mb-8 max-w-about">{page.summary}</p>
          <Features page={page} itemClassName={`rounded-lp ${box}`} />
        </section>
        <FactsAndFaqs page={page} className="pb-20 lg:pb-28" />
        <section className="pt-4 pb-6">
          <Mascot className="mx-auto mb-6 w-[170px]" />
          <Closing
            page={page}
            buttonClassName={`px-5! mobile:px-4!  mobile:text-[15px] ${button}`}
            titleClassName="text-[clamp(26px,7.4vw,46px)] leading-[1.45]"
          />
        </section>
      </Wrap>
    </LpRoot>
  );
}
