import Link from "next/link";

import { snsLinks } from "@/shared/sns";
import { SvgIcon } from "@/shared/ui/svg-icon";

import type { AppPage } from "../types";
import { GyorekiSea } from "./gyoreki-sea";

type Props = { page: AppPage };

const appStore = snsLinks.find(({ label }) => label === "App Store");

function StoreButton({ page, light = false }: Props & { light?: boolean }) {
  const color = light
    ? "bg-gyoreki-paper text-gyoreki-ink hover:bg-white"
    : "bg-gyoreki-ink text-white hover:bg-gyoreki-teal";
  return page.stores.map((store) => (
    <a
      key={store.href}
      href={store.href}
      aria-label={`${page.name}（${store.label}）`}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-base font-bold motion-safe:transition-colors mobile:gap-2 mobile:px-4 mobile:text-sm ${color}`}
    >
      {appStore && <SvgIcon icon={appStore.icon} className="size-5 fill-current" />}
      {store.label}
    </a>
  ));
}

function Cover({ page }: Props) {
  return (
    <header className="bg-gyoreki-paper">
      <div className="relative mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-2 px-6 pt-5 lg:grid-cols-[44%_1fr] lg:px-10 lg:pt-16 lg:pb-44 mobile:px-5">
        <div className="flex w-fit items-center gap-2 mobile:flex-col mobile:gap-0">
          <img
            width="288"
            height="113"
            src="/lp/gyoreki/small/logo.webp"
            alt=""
            className="w-24 mobile:w-[76px]"
          />
          <span className="text-sm font-bold tracking-heading mobile:text-tiny mobile:tracking-[0.24em]">
            {page.reading}
          </span>
        </div>
        <h1 className="relative col-span-full row-start-2 mt-9 text-center font-gyoreki text-gyoreki-title leading-[1.34] font-black tracking-meta lg:col-span-1 lg:text-left lg:text-gyoreki-cover">
          あなたの{page.name}を
          <br />
          つくろう<span className="inline-block w-0">。</span>
        </h1>
        <div className="col-span-full row-start-3 -mx-6 -mt-1 lg:absolute lg:right-0 lg:bottom-0 lg:col-auto lg:row-auto lg:m-0 lg:w-[55%] xl:-right-[3%] xl:w-[57%] mobile:-mx-5">
          <div className="mx-auto max-w-xl lg:max-w-none">
            <GyorekiSea />
          </div>
        </div>
        <div className="relative col-span-full row-start-4 -mx-6 -mt-px bg-gyoreki-sea px-8 pt-4 text-white lg:col-span-1 lg:row-start-3 lg:mx-0 lg:mt-6 lg:bg-transparent lg:p-0 lg:text-gyoreki-ink mobile:-mx-5">
          <p className="mx-auto max-w-[25em] leading-loose font-medium lg:mx-0 lg:max-w-[22em] lg:text-base">
            {page.summary}
          </p>
        </div>
        <div className="relative col-start-2 row-start-1 lg:col-start-1 lg:row-start-4 lg:mt-8">
          <StoreButton page={page} />
        </div>
      </div>
    </header>
  );
}

const levels = [
  { name: "未経験", card: "bg-gyoreki-pale" },
  { name: "食べた", card: "bg-gyoreki-blue" },
  { name: "調理した", card: "bg-gyoreki-silver" },
  { name: "捌いた", card: "bg-gyoreki-gold" },
  { name: "獲った", card: "bg-gyoreki-rainbow" },
];

function Levels({ page }: Props) {
  const [record] = page.features;
  return (
    <section className="bg-gyoreki-sea px-5 pt-12 pb-16 text-center text-white">
      <h2 className="font-gyoreki text-gyoreki-heading font-black tracking-meta">{record.title}</h2>
      <ul className="mx-auto mt-5 grid max-w-xl grid-cols-5 gap-3 mobile:gap-2">
        {levels.map((level, index) => (
          <li key={level.name} className="text-gyoreki-level font-bold tracking-normal">
            <div
              className={`mb-2 flex aspect-6/5 items-center rounded-[20%] p-1.5 lg:p-3 ${level.card}`}
            >
              <img
                width="360"
                height="143"
                loading="lazy"
                src="/lp/gyoreki/small/fish-0002.webp"
                alt=""
                className={index === 0 ? "opacity-40 grayscale" : ""}
              />
            </div>
            {level.name}
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-6 max-w-[25em] text-balance">{record.text}</p>
    </section>
  );
}

function Wave() {
  return (
    <svg
      viewBox="0 0 800 50"
      width="800"
      height="50"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="-my-px h-10 w-full fill-gyoreki-sea md:h-16"
    >
      <path d="M0 0h800v29Q695 57 559 33T232 29T0 24Z" />
    </svg>
  );
}

/** 画面と説明を対にして、小さい画面でも横に送らずに読めるようにする。 */
function Guide({ page }: Props) {
  const [, species, search, share] = page.features;
  const [list, detail, card] = page.screens;
  const entries = [
    { feature: species, screen: detail, fish: "0048", width: 256, height: 124 },
    { feature: search, screen: list, fish: "0001", width: 360, height: 174 },
    { feature: share, screen: card, fish: "0075", width: 256, height: 91 },
  ];
  return (
    <div className="mx-auto grid max-w-5xl gap-16 px-6 py-16 md:grid-cols-3 md:gap-9 md:py-24 lg:gap-12 mobile:px-5">
      {entries.map(({ feature, screen, fish, width, height }, index) => (
        <section
          key={feature.title}
          className="group mx-auto grid max-w-lg grid-cols-2 items-center gap-7 md:flex md:flex-col md:items-center md:gap-8 mobile:gap-5"
        >
          <a
            href={screen.src}
            className="row-start-1 w-full max-w-56 cursor-zoom-in rounded-[14%/6.44%] shadow-gyoreki-screen outline-offset-4 group-even:col-start-2"
          >
            <img
              className="w-full rounded-[inherit] border-4 border-gyoreki-ink md:border-[5px]"
              src={screen.src}
              alt={screen.alt}
              width="480"
              height="1043"
              loading="lazy"
            />
          </a>
          <div className="row-start-1 md:w-full">
            <img
              width={width}
              height={height}
              src={`/lp/gyoreki/small/fish-${fish}.webp`}
              loading="lazy"
              alt=""
              className={`mb-5 w-24 md:hidden ${index === 1 ? "-scale-x-100 rotate-6" : "-rotate-6"}`}
            />
            <h2 className="font-gyoreki text-gyoreki-caption leading-normal font-black tracking-label text-balance md:text-center md:text-xl lg:text-gyoreki-caption">
              {feature.title}
            </h2>
            <p className="mt-3">{feature.text}</p>
          </div>
        </section>
      ))}
    </div>
  );
}

const illustrations = [
  { fish: "0119", width: 256, height: 95 },
  { fish: "0076", width: 256, height: 96 },
  { fish: "0008", width: 256, height: 93 },
  { fish: "0111", width: 256, height: 109 },
];

function Uses({ page }: Props) {
  return (
    <section className="bg-gyoreki-paper px-6 py-16 md:py-20">
      <h2 className="text-center font-gyoreki text-gyoreki-heading font-black tracking-meta">
        こんなときに
      </h2>
      <ul className="mx-auto mt-7 grid max-w-lg gap-y-6 md:mt-10 md:max-w-4xl md:grid-cols-2 md:gap-x-16 md:gap-y-10">
        {page.uses.map((use, index) => {
          const illustration = illustrations[index];
          return (
            <li
              key={use}
              className="grid grid-cols-[30%_1fr] items-center gap-6 font-medium mobile:gap-5"
            >
              {illustration && (
                <img
                  src={`/lp/gyoreki/small/fish-${illustration.fish}.webp`}
                  width={illustration.width}
                  height={illustration.height}
                  loading="lazy"
                  alt=""
                />
              )}
              <span className="col-start-2">{use}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Information({ page }: Props) {
  return (
    <div className="mx-auto grid max-w-6xl gap-16 px-6 py-16 lg:grid-cols-2 lg:gap-24 lg:px-12 lg:py-24">
      <section className="mx-auto w-full max-w-xl">
        <h2 className="mb-6 text-center font-gyoreki text-gyoreki-heading font-black tracking-meta">
          料金と対応環境
        </h2>
        <dl>
          {page.facts.map(({ label, value }) => (
            <div
              key={label}
              className="grid grid-cols-[5em_1fr] gap-4 border-b border-gyoreki-teal/20 py-4 mobile:gap-2"
            >
              <dt className="font-bold text-gyoreki-teal">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="mx-auto w-full max-w-xl">
        <h2 className="mb-6 text-center font-gyoreki text-gyoreki-heading font-black tracking-meta">
          よくある質問
        </h2>
        <div className="grid gap-3">
          {page.faqs.map(({ question, answer }) => (
            <details key={question} className="group rounded-[20px] bg-white">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-bold hover:text-gyoreki-teal [&::-webkit-details-marker]:hidden">
                {question}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  aria-hidden="true"
                  className="shrink-0 stroke-gyoreki-teal stroke-2"
                >
                  <path d="M1 9h16" />
                  <path d="M9 1v16" className="group-open:hidden" />
                </svg>
              </summary>
              <p className="px-5 pb-5">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

function Download({ page }: Props) {
  return (
    <div className="bg-gyoreki-sea text-center text-white">
      <div className="relative mx-auto max-w-2xl px-5 pt-14">
        <img
          src="/lp/gyoreki/small/fish-0116.webp"
          width="256"
          height="231"
          loading="lazy"
          alt=""
          className="absolute -top-1 left-[4%] w-28 -rotate-12 mobile:w-[18%]"
        />
        <img
          src="/lp/gyoreki/small/fish-0128.webp"
          width="256"
          height="155"
          loading="lazy"
          alt=""
          className="absolute top-5 right-[3%] w-32 rotate-12 mobile:w-[20%]"
        />
        <div className="mb-6 flex items-center justify-center gap-4">
          <img
            src={page.icon}
            alt=""
            width="132"
            height="132"
            loading="lazy"
            className="size-16 rounded-icon shadow-icon"
          />
          <img
            src="/lp/gyoreki/small/logo.webp"
            alt={page.name}
            width="288"
            height="113"
            loading="lazy"
            className="w-24 brightness-0 invert"
          />
        </div>
        <StoreButton page={page} light />
        <div className="mt-7 flex flex-wrap justify-center gap-x-6 text-note underline underline-offset-4">
          {page.privacyHref && (
            <a href={page.privacyHref} className="inline-flex min-h-11 items-center">
              {page.name}のプライバシーポリシー
            </a>
          )}
          <Link href="/" prefetch={false} className="inline-flex min-h-11 items-center">
            ほかのアプリを見る
          </Link>
        </div>
      </div>
    </div>
  );
}

export function GyorekiDesign({ page }: Props) {
  return (
    <div className="overflow-clip bg-gyoreki-foam text-gyoreki-ink">
      <Cover page={page} />
      <Levels page={page} />
      <Wave />
      <Guide page={page} />
      <Uses page={page} />
      <Information page={page} />
      <div className="rotate-180">
        <Wave />
      </div>
      <Download page={page} />
    </div>
  );
}
