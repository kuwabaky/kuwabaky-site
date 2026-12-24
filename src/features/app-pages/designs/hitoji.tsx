import { type Season, yearTypes } from "./hitoji-types.ts";
import {
  Closing,
  type DesignProps,
  FactsAndFaqs,
  Features,
  Heading,
  LpRoot,
  NameTag,
  Points,
  Screens,
  Steps,
  StoreButtons,
  Wrap,
} from "./parts";

const theme = {
  "--lp-ground": "#f5f0e6",
  "--lp-ink": "#1d1a17",
  "--lp-sub": "#5d554b",
  "--lp-card": "#fdfaf3",
  "--lp-line": "#d9cfbd",
  "--lp-accent": "#1d1a17",
  "--lp-on-accent": "#fdfaf3",
  "--lp-mark": "#b8321f",
  "--lp-radius": "4px",
  "--lp-font": '"lp-hitoji", "Hiragino Mincho ProN", "Noto Serif JP", serif',
} as const;

const seasons: readonly { id: Season; name: string; tint: string }[] = [
  { id: "spring", name: "春", tint: "bg-[#e9efdb]" },
  { id: "summer", name: "夏", tint: "bg-[#dfebee]" },
  { id: "autumn", name: "秋", tint: "bg-[#f6e3d2]" },
  { id: "winter", name: "冬", tint: "bg-[#e6e6ec]" },
];

/** 朱の印。 */
function Seal({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex items-center justify-center rounded-[3px] bg-lp-mark font-lp text-lp-card ${className}`}
    >
      {children}
    </span>
  );
}

/** 和紙に散らした、薄い墨の字。 */
function KanjiField({ className = "" }: { className?: string }) {
  return (
    <p
      aria-hidden="true"
      className={`[mask-image:linear-gradient(#000_40%,transparent_92%)] font-lp text-[56px] leading-[1.35] tracking-[0.14em] break-all text-lp-ink/5 select-none lg:text-[84px] ${className}`}
    >
      {yearTypes.map((type) => type.kanji).join("")}
    </p>
  );
}

/** ひとじの紹介ページ。書き初めのように、大きな1字と縦書きで見せる。 */
export function HitojiDesign({ page }: DesignProps) {
  const { pitch } = page;
  return (
    <LpRoot slug={page.slug} theme={theme}>
      <header className="relative overflow-hidden">
        <KanjiField className="absolute inset-0" />
        <Wrap className="relative pt-6 pb-16 lg:grid lg:min-h-[740px] lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-10">
          <h1 className="lg:order-2 lg:self-center">
            <NameTag page={page} className="lg:absolute lg:top-8 lg:left-10" />
            <span className="mt-4 flex items-start justify-between lg:justify-center lg:gap-10">
              <span aria-hidden="true" className="relative block">
                <span className="block font-lp text-[clamp(200px,60vw,400px)] leading-[1.15] lg:text-[420px]">
                  貫
                </span>
                <Seal className="absolute right-1 -bottom-3 size-11 text-[26px] lg:size-16 lg:text-[38px]">
                  字
                </Seal>
              </span>
              <span className="mt-2 block font-lp [font-feature-settings:normal] text-[clamp(32px,9.6vw,56px)] leading-[1.34] tracking-[0.06em] [writing-mode:vertical-rl]">
                {pitch.headline.map((line, index) => (
                  <span key={line} className={`block ${index ? "mt-[1.6em]" : ""}`}>
                    {line.split(/(\d)/).map((part) =>
                      /\d/.test(part) ? (
                        <span key={part} className="[text-combine-upright:all]">
                          {part}
                        </span>
                      ) : (
                        part
                      ),
                    )}
                  </span>
                ))}
              </span>
            </span>
          </h1>
          <div className="mt-6 lg:mt-16">
            <p className="max-w-[26em] text-[16px] lg:text-[17px]">{pitch.lead}</p>
            <StoreButtons
              page={page}
              className="mt-6"
              buttonClassName="rounded-lp bg-lp-mark text-white"
            />
            <Points page={page} className="mt-4" />
          </div>
        </Wrap>
      </header>

      <section className="bg-lp-card py-20 lg:py-28">
        <Wrap>
          <Heading className="text-center">{pitch.signature.heading}</Heading>
          <p className="mx-auto mt-3 mb-10 max-w-[32em] text-lp-sub md:text-center">
            {pitch.signature.text}
          </p>
          <div className="grid gap-6 lg:grid-cols-2">
            {seasons.map((season) => (
              <div key={season.id} className={`p-4 lg:p-6 ${season.tint}`}>
                <p className="mb-3 font-lp text-[26px] leading-none">{season.name}</p>
                <ul className="grid grid-cols-2 gap-3">
                  {yearTypes
                    .filter((type) => type.season === season.id)
                    .map((type) => (
                      <li key={type.name} className="bg-lp-card px-3 pt-3 pb-4 text-center">
                        <p className="flex items-end justify-center gap-1.5 font-lp">
                          <span className="text-[76px] leading-[1.15]">{type.kanji[0]}</span>
                          <span className="flex flex-col pb-2 text-[24px] leading-[1.3] text-lp-sub">
                            <span>{type.kanji[1]}</span>
                            <span>{type.kanji[2]}</span>
                          </span>
                        </p>
                        <h3 className="mt-1 text-note leading-[1.5] font-bold text-balance">
                          {type.name}
                        </h3>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <Wrap>
        <section className="py-20 lg:py-28">
          <Heading className="mb-8">{pitch.steps.heading}</Heading>
          <Steps
            page={page}
            itemClassName="border-t-2 border-lp-ink pt-6 pb-4"
            numberClassName="text-lp-mark"
          />
        </section>
      </Wrap>

      <section className="bg-lp-ink py-20 text-lp-card lg:py-28">
        <Wrap>
          <Heading className="mb-10 text-center">{pitch.headings.uses}</Heading>
          <ul className="mx-auto flex max-w-[560px] flex-row-reverse justify-between">
            {page.uses.map((use) => (
              <li
                key={use}
                className="h-[21em] border-r border-lp-card/35 pr-3 font-lp [font-feature-settings:normal] text-[17px] leading-[1.7] tracking-[0.1em] [text-orientation:upright] [writing-mode:vertical-rl] lg:text-[18px]"
              >
                {use}
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <Wrap>
        <section className="py-20 lg:py-28">
          <Heading className="mb-4">{pitch.headings.features}</Heading>
          <p className="mb-8 max-w-about text-lp-sub">{page.summary}</p>
          <Features page={page} itemClassName="border border-lp-line bg-lp-card" />
        </section>
        <section className="pb-20 lg:pb-28">
          <Heading className="mb-8 text-center">{pitch.headings.screens}</Heading>
          <Screens page={page} imageClassName="border border-lp-line" />
        </section>
        <FactsAndFaqs page={page} className="pb-20 lg:pb-28" />
      </Wrap>

      <section className="relative overflow-hidden bg-lp-card pt-20 pb-6">
        <KanjiField className="absolute inset-0" />
        <Wrap className="relative">
          <Seal className="mx-auto mb-6 size-16 text-[38px]">字</Seal>
          <Closing page={page} buttonClassName="rounded-lp bg-lp-mark text-white" />
        </Wrap>
      </section>
    </LpRoot>
  );
}
