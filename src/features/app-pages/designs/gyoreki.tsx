import { LevelDots, LevelLadder, SearchSketch, ShareMosaic, SpeciesCollage } from "./gyoreki-art";
import { Fish, type FishId } from "./gyoreki-fish";
import { GyorekiSea } from "./gyoreki-sea";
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
  "--lp-ground": "#f0f7f4",
  "--lp-ink": "#123b53",
  "--lp-sub": "#466270",
  "--lp-card": "#ffffff",
  "--lp-line": "#cfe0db",
  "--lp-accent": "#123b53",
  "--lp-on-accent": "#ffffff",
  "--lp-mark": "#e04e2c",
} as const;

/** 「こんなときに」の短冊に添える魚と、短冊の傾き。 */
const stripFish: readonly FishId[] = ["0001", "0076", "0040", "0003"];
const stripTilt = ["rotate-[1.5deg]", "-rotate-2", "rotate-1", "-rotate-1"] as const;

/** 「できること」の絵。データの並び（5段階、500種、検索、共有）と同じ順に置く。 */
const featureArt = [
  <div key="levels" className="grid h-full grid-cols-3 content-center gap-2.5 bg-gy-ate/50 px-5">
    {(["0012", "0002", "0018", "0008", "0048", "0100"] as const).map((id, index) => (
      <span
        key={id}
        className={`flex aspect-[3/2] items-center justify-center rounded-2xl ${
          ["bg-gy-rainbow", "bg-gy-gold", "bg-white", "bg-gy-silver", "bg-gy-gold", "bg-white"][
            index
          ]
        }`}
      >
        <Fish id={id} small className="h-auto w-[78%]" />
      </span>
    ))}
  </div>,
  <SpeciesCollage key="species" />,
  <SearchSketch key="search" />,
  <ShareMosaic key="share" />,
];

/**
 * 魚歴の紹介ページ。波の上の魚から始まり、海の中で図鑑に色が付き、最後にまた海へ出る。
 */
export function GyorekiDesign({ page }: DesignProps) {
  const { pitch } = page;
  return (
    <LpRoot slug={page.slug} theme={theme}>
      <header className="relative bg-gy-paper">
        <div className="mx-auto max-w-[1120px] lg:grid lg:grid-cols-[1fr_1.15fr] lg:pt-10">
          <div className="lg:order-2 lg:self-end">
            <GyorekiSea />
          </div>
          <div className="relative -mt-px bg-gy-sea px-6 pt-3 pb-14 text-white lg:z-10 lg:bg-transparent lg:pt-16 lg:pb-52 lg:pl-10 lg:text-lp-ink">
            <h1>
              <NameTag page={page} />
              <span className="mt-5 block font-lp text-[clamp(40px,11.6vw,64px)] leading-[1.25]">
                <Lines lines={pitch.headline} />
              </span>
            </h1>
            <p className="mt-4 max-w-[30em]">{pitch.lead}</p>
            <StoreButtons
              page={page}
              className="mt-7"
              buttonClassName="rounded-full bg-white text-lp-ink lg:bg-lp-accent lg:text-white"
            />
            <Points page={page} className="mt-4 [--lp-mark:#8fe0d6] lg:[--lp-mark:#e04e2c]" />
          </div>
        </div>
      </header>

      <section className="bg-linear-to-b from-gy-sea to-[#0b6b7f] pt-6 pb-24 text-white lg:pt-16">
        <Wrap className="lg:grid lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-14">
          <div>
            <LevelDots className="mb-3" />
            <Heading>{pitch.signature.heading}</Heading>
            <p className="mt-3">{pitch.signature.text}</p>
          </div>
          <LevelLadder />
        </Wrap>
      </section>

      <Wrap>
        <section className="py-20 lg:py-28">
          <Heading className="mb-8">{pitch.headings.uses}</Heading>
          <ul className="flex flex-row-reverse justify-center gap-2 sm:gap-6">
            {page.uses.map((use, index) => (
              <li
                key={use}
                className={`flex flex-col items-center rounded-t-sm rounded-b-xl bg-white px-2.5 pt-6 pb-3 shadow-gy sm:px-5 ${stripTilt[index % stripTilt.length]}`}
              >
                <p className="h-[14.4em] font-lp [font-feature-settings:normal] text-[16px] leading-[1.6] tracking-[0.08em] [writing-mode:vertical-rl] sm:text-[19px]">
                  {use}
                </p>
                <Fish
                  id={stripFish[index % stripFish.length]}
                  small
                  className={`mt-3 h-auto w-[50px] sm:w-[64px] ${index === 1 ? "opacity-45 grayscale" : "gy-tint"}`}
                />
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
          <Features page={page} art={featureArt} artClassName="h-[270px]" />
        </section>

        <section className="pb-20 lg:pb-28">
          <Heading className="mb-8 text-center">{pitch.headings.screens}</Heading>
          <Screens page={page} />
        </section>

        <FactsAndFaqs page={page} className="pb-24 lg:pb-32" />
      </Wrap>

      <section className="relative bg-gy-ocean text-white [--lp-mark:#8fe0d6]">
        <svg
          viewBox="0 0 1440 40"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute -top-[23px] left-0 h-6 w-full fill-[#17808f] lg:-top-[39px] lg:h-10"
        >
          <path d="M0 40V22c120-24 240-24 360 0s240 24 360 0 240-24 360 0 240 24 360 0v18z" />
        </svg>
        <div aria-hidden="true" className="relative mx-auto h-[230px] max-w-[720px] lg:h-[330px]">
          <Fish id="0018" small className="absolute top-[14%] left-[6%] h-auto w-[24%] gy-drift" />
          <Fish id="0008" small className="absolute top-[10%] right-[8%] h-auto w-[22%] gy-drift" />
          <Fish id="0002" className="absolute top-[34%] left-[17%] h-auto w-[66%] gy-drift" />
          <Fish
            id="0003"
            small
            className="absolute right-[4%] bottom-[4%] h-auto w-[19%] gy-drift"
          />
          <Fish
            id="0040"
            small
            className="absolute bottom-[2%] left-[4%] h-auto w-[25%] gy-drift"
          />
        </div>
        <Wrap className="pt-6 pb-10">
          <Closing page={page} buttonClassName="rounded-full bg-white text-lp-ink" />
        </Wrap>
      </section>
    </LpRoot>
  );
}
