import "@fontsource/zen-maru-gothic/900.css";

import Link from "next/link";

import type { AppPage } from "../types";
import {
  LevelDots,
  LevelLadder,
  SearchSketch,
  ShareMosaic,
  SpeciesCollage,
  ZukanWall,
} from "./gyoreki-art";
import { Fish, type FishId } from "./gyoreki-fish";

const catchphrase = ["あなたの", "魚歴", "を", "つくろう。"] as const;

/** 「できること」の絵。データの並び（5段階、500種、検索、共有）と同じ順に置く。 */
const featureArt = [
  { art: <LevelLadder />, ground: "bg-white" },
  { art: <SpeciesCollage />, ground: "bg-[linear-gradient(180deg,#e2f0f6,#f0f7f4)]" },
  { art: <SearchSketch />, ground: "bg-white" },
  { art: <ShareMosaic />, ground: "bg-gy-ground" },
] as const;

/** 「こんなときに」の短冊に添える魚と、短冊の傾き。 */
const stripFish: readonly FishId[] = ["0001", "0076", "0040", "0003"];
const stripTilt = ["rotate-[1.5deg]", "-rotate-2", "rotate-1", "-rotate-1"] as const;

/** 画面の重ね方。1枚目を手前の中央に、2枚目と3枚目を左右の奥に置く。 */
const screenPlace = [
  "top-0 left-[27%] z-10 w-[46%]",
  "top-[7%] left-0 w-[41%] -rotate-6",
  "top-[7%] right-0 w-[41%] rotate-6",
] as const;

function Arrow() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="size-4 fill-none stroke-current stroke-[2.4]"
    >
      <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** ストアへ進むボタン。海の帯の上では白にする。 */
function StoreButtons({ page, onSea = false }: { page: AppPage; onSea?: boolean }) {
  const tone = onSea ? "bg-white text-gy-ink" : "bg-gy-ink text-white";
  return (
    <ul className="flex flex-wrap gap-3">
      {page.stores.map((store) => (
        <li key={store.href}>
          <a
            href={store.href}
            className={`inline-flex min-h-14 items-center gap-2.5 rounded-full pr-7 pl-8 text-[16px] font-bold shadow-gy transition-transform hover:-translate-y-0.5 ${tone}`}
          >
            {store.label}
            <Arrow />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Catchphrase({ className }: { className: string }) {
  return (
    <p className={`font-gy text-gy-catch font-black tracking-label ${className}`}>
      <span className="block">
        {catchphrase[0]}
        <span className="bg-gy-rainbow bg-[length:100%_0.3em] bg-bottom bg-no-repeat">
          {catchphrase[1]}
        </span>
        {catchphrase[2]}
      </span>
      <span className="block">{catchphrase[3]}</span>
    </p>
  );
}

/** 節の見出し。右に、画面に入ると色が付く魚を1尾添えられる。 */
function Heading({ children, fish }: { children: React.ReactNode; fish?: FishId }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 lg:mb-10">
      <div>
        <LevelDots className="mb-3" />
        <h2 className="font-gy text-gy-head font-black tracking-label">{children}</h2>
      </div>
      {fish && <Fish id={fish} small className="mb-1.5 h-auto w-[92px] gy-tint lg:w-[120px]" />}
    </div>
  );
}

/**
 * 魚歴の紹介ページ。
 * 考え方は「色がつく図鑑」。記録するほど札に色が付くアプリの楽しさを、ページそのもので見せる。
 * 最初の画面で図鑑の札に色が付き、スクロールで魚に色が戻り、最後は海に出る。
 */
export function GyorekiDesign({ page }: { page: AppPage }) {
  return (
    <div className="overflow-x-clip bg-gy-ground text-gy-ink">
      <header className="mx-auto max-w-[1120px] lg:grid lg:min-h-[700px] lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-4 lg:px-10">
        <div className="relative h-[312px] overflow-hidden [mask-image:linear-gradient(#000_70%,transparent)] md:h-[430px] lg:order-2 lg:mr-[min(0px,calc((1040px-100vw)/2))] lg:h-[700px] lg:[mask-image:linear-gradient(to_right,transparent,#000_14%),linear-gradient(#000_78%,transparent)] lg:[mask-composite:intersect]">
          <ZukanWall />
        </div>

        <div className="relative -mt-5 px-6 pb-16 lg:mt-0 lg:px-0 lg:pb-0">
          <img
            src="/lp/gyoreki/logo.png"
            alt=""
            width={1790}
            height={702}
            className="-ml-2.5 h-auto w-[186px] lg:w-[240px]"
          />
          <h1 className="mt-2 flex items-center gap-2.5 text-[15px] font-bold tracking-[0.32em]">
            <img
              src={page.icon}
              alt=""
              width={28}
              height={28}
              className="size-7 rounded-icon shadow-icon"
            />
            {page.name}
            {page.reading && (
              <span className="-ml-1 text-note font-normal tracking-[0.2em] text-gy-sub">
                {page.reading}
              </span>
            )}
          </h1>
          <Catchphrase className="mt-6" />
          <p className="mt-5 max-w-about">{page.summary}</p>
          <div className="mt-8">
            <StoreButtons page={page} />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1120px] px-6 lg:px-10">
        {page.screens.length > 0 && (
          <section className="pt-10 pb-20 lg:pt-28 lg:pb-28">
            <Heading>自分だけの魚図鑑</Heading>
            <ul className="relative mx-auto aspect-[100/103] max-w-[560px]">
              {page.screens.map((screen, index) => (
                <li
                  key={screen.src}
                  className={`absolute overflow-hidden rounded-[9%/4.2%] border-[4px] border-white bg-white shadow-gy lg:border-[6px] ${screenPlace[index % screenPlace.length]}`}
                >
                  <img
                    src={screen.src}
                    alt={screen.alt}
                    width={480}
                    height={1043}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="pb-20 lg:pb-28">
          <Heading fish="0100">こんなときに</Heading>
          <div className="relative pt-3">
            <span
              aria-hidden="true"
              className="absolute inset-x-[-24px] top-[18px] h-px bg-gy-ink/25 lg:inset-x-0"
            />
            <ul className="flex flex-row-reverse justify-center gap-2 sm:gap-6">
              {page.uses.map((use, index) => (
                <li
                  key={use}
                  className={`relative flex flex-col items-center rounded-t-sm rounded-b-xl bg-white px-2.5 pt-7 pb-3 shadow-gy sm:px-5 ${stripTilt[index % stripTilt.length]}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-[3px] size-2.5 rounded-full bg-gy-teal ring-2 ring-white"
                  />
                  <p className="h-[14.4em] font-gy [font-feature-settings:normal] text-[16px] leading-[1.6] font-black tracking-[0.08em] [writing-mode:vertical-rl] sm:text-[19px]">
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
          </div>
        </section>

        <section className="pb-20 lg:pb-28">
          <Heading>できること</Heading>
          <ul className="grid gap-5 md:grid-cols-2 lg:gap-7">
            {page.features.map((feature, index) => {
              const { art, ground } = featureArt[index % featureArt.length];
              return (
                <li
                  key={feature.title}
                  className="overflow-hidden rounded-[28px] bg-white shadow-gy"
                >
                  <div className={`h-[280px] py-4 ${ground}`}>{art}</div>
                  <div className="px-6 pt-5 pb-7">
                    <h3 className="font-gy text-[21px] font-black tracking-label">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-gy-sub">{feature.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="pb-20 lg:pb-28">
          <Heading fish="0082">料金と対応環境</Heading>
          <dl className="grid gap-3 md:grid-cols-2 lg:gap-4">
            {page.facts.map((fact) => (
              <div key={fact.label} className="rounded-gy bg-white px-6 py-5">
                <dt className="text-note font-bold tracking-meta text-gy-link">{fact.label}</dt>
                <dd className="mt-1">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="pb-24 lg:pb-32">
          <Heading fish="0075">よくある質問</Heading>
          <div className="grid gap-3 md:grid-cols-2 lg:gap-4">
            {page.faqs.map((faq) => (
              <div key={faq.question} className="relative rounded-gy bg-white py-5 pr-6 pl-[60px]">
                <span
                  aria-hidden="true"
                  className="absolute top-[18px] left-4 flex size-8 items-center justify-center rounded-full bg-gy-ate font-gy text-[15px] leading-none font-black"
                >
                  Q
                </span>
                <h3 className="leading-stack font-bold">{faq.question}</h3>
                <p className="mt-2 text-gy-sub">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="relative bg-gy-ocean text-white">
        <svg
          viewBox="0 0 1440 40"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute -top-[23px] left-0 h-6 w-full fill-[#2f74a8] lg:-top-[39px] lg:h-10"
        >
          <path d="M0 40V22c120-24 240-24 360 0s240 24 360 0 240-24 360 0 240 24 360 0v18z" />
        </svg>

        <div aria-hidden="true" className="relative mx-auto h-[230px] max-w-[720px] lg:h-[330px]">
          <span className="absolute top-[18%] left-[44%] size-3 rounded-full border-2 border-white/35" />
          <span className="absolute top-[8%] left-[49%] size-1.5 rounded-full border-2 border-white/35" />
          <span className="absolute right-[30%] bottom-[10%] size-2 rounded-full border-2 border-white/30" />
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

        <div className="mx-auto flex max-w-[720px] flex-col items-center px-6 pt-6 pb-10 text-center">
          <img
            src={page.icon}
            alt=""
            width={72}
            height={72}
            loading="lazy"
            decoding="async"
            className="size-[72px] rounded-icon ring-2 ring-white/80"
          />
          <Catchphrase className="mt-6" />
          <div className="mt-8">
            <StoreButtons page={page} onSea />
          </div>
          <p className="mt-10 flex flex-wrap justify-center gap-x-7 text-note">
            {page.privacyHref && (
              <a
                href={page.privacyHref}
                className="inline-flex min-h-11 items-center underline decoration-white/50 underline-offset-4 hover:decoration-white"
              >
                {page.name}のプライバシーポリシー
              </a>
            )}
            <Link
              href="/"
              prefetch={false}
              className="inline-flex min-h-11 items-center underline decoration-white/50 underline-offset-4 hover:decoration-white"
            >
              ほかのアプリを見る
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
