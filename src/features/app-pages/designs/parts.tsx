import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import type { AppPage } from "../types";

export type DesignProps = { page: AppPage };

/**
 * 紹介ページの外枠。色と字体はページごとに theme の変数で渡し、中の部品は lp-* の名前で使う。
 * 字体は、そのページで使う字だけに小さくした物（scripts/make-lp-fonts.mjs）を先に読む。
 */
export function LpRoot({
  slug,
  theme,
  className = "",
  children,
}: {
  slug: string;
  theme: Readonly<Record<`--lp-${string}`, string>>;
  className?: string;
  children: ReactNode;
}) {
  const font = `/lp/${slug}/font.woff2`;
  return (
    <div
      className={`overflow-x-clip bg-lp-ground text-lp-ink ${className}`}
      style={{ "--lp-font": `"lp-${slug}"`, ...theme } as CSSProperties}
    >
      <link rel="preload" as="font" type="font/woff2" href={font} crossOrigin="" />
      <style
        href={`lp-font-${slug}`}
        precedence="default"
      >{`@font-face{font-family:"lp-${slug}";src:url(${font}) format("woff2");font-weight:100 900;font-display:swap}`}</style>
      {children}
    </div>
  );
}

/** 見出しなどの、行の決まった文。 */
export function Lines({ lines }: { lines: readonly string[] }) {
  return lines.map((line) => (
    <span key={line} className="block">
      {line}
    </span>
  ));
}

/** 名前と用途。h1 の中で、大きな見出しの前に置く。 */
export function NameTag({ page, className = "" }: DesignProps & { className?: string }) {
  return (
    <span
      className={`flex items-center gap-2.5 text-[14px] leading-[1.45] font-bold tracking-label ${className}`}
    >
      <img
        src={page.icon}
        alt=""
        width={36}
        height={36}
        className="size-9 shrink-0 rounded-icon shadow-icon"
      />
      <span className="text-left">
        <span className="block">
          {page.name}
          {page.reading && <span className="font-normal">（{page.reading}）</span>}
        </span>
        <span className="block text-meta font-normal">{page.pitch.tagline}</span>
      </span>
    </span>
  );
}

/** ストアへ進むボタン。いちばん目立つ物を、最初の画面とページの終わりに置く。 */
export function StoreButtons({
  page,
  className = "",
  buttonClassName = "rounded-full bg-lp-accent text-lp-on-accent",
}: DesignProps & { className?: string; buttonClassName?: string }) {
  return (
    <ul
      className={`gap-3 ${page.stores.length > 1 ? "grid w-full max-w-[400px] grid-cols-2" : "flex"} ${className}`}
    >
      {page.stores.map((store) => (
        <li
          key={store.href}
          className={store.label.startsWith("Safari") ? "mobile:order-first" : ""}
        >
          <a
            href={store.href}
            className={`inline-flex min-h-14 w-full items-center justify-between gap-2 px-7 text-[16px] font-bold whitespace-nowrap transition-transform hover:-translate-y-0.5 ${buttonClassName}`}
          >
            {store.label}
            <svg
              viewBox="0 0 20 20"
              aria-hidden="true"
              className="size-4 shrink-0 fill-none stroke-current stroke-[2.4]"
            >
              <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** 始めやすさの事実。ボタンのそばに置く。 */
export function Points({ page, className = "" }: DesignProps & { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-1 text-note font-bold ${className}`}>
      {page.pitch.points.map((point) => (
        <li key={point} className="flex items-center gap-1.5">
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="size-4 fill-none stroke-lp-mark stroke-[2.4]"
          >
            <path d="m3 8.5 3.4 3.4L13 4.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {point}
        </li>
      ))}
    </ul>
  );
}

export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1080px] px-6 lg:px-10 ${className}`}>{children}</div>;
}

export function Heading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`font-lp text-lp-head tracking-label text-balance ${className}`}>{children}</h2>
  );
}

/** 手順。番号はデザインの字体で大きく出す。art には、手順ごとの絵を同じ順で渡す。 */
export function Steps({
  page,
  art,
  itemClassName = "rounded-lp bg-lp-card p-6",
  numberClassName = "text-lp-mark",
  className = "",
}: DesignProps & {
  art?: readonly ReactNode[];
  itemClassName?: string;
  numberClassName?: string;
  className?: string;
}) {
  return (
    <ol className={`grid gap-4 md:grid-cols-3 lg:gap-6 ${className}`}>
      {page.pitch.steps.items.map((step, index) => (
        <li key={step.title} className={itemClassName}>
          {art?.[index]}
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className={`font-lp text-[40px] leading-none ${numberClassName}`}
            >
              {index + 1}
            </span>
            <div>
              <h3 className="font-lp-title text-[19px] leading-[1.5] font-bold">{step.title}</h3>
              <p className="mt-1.5 text-lp-sub">{step.text}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** できること。art には、機能ごとの絵を同じ順で渡す。 */
export function Features({
  page,
  art,
  itemClassName = "overflow-hidden rounded-lp bg-lp-card",
  artClassName = "h-[230px]",
}: DesignProps & {
  art?: readonly ReactNode[];
  itemClassName?: string;
  artClassName?: string;
}) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:gap-6">
      {page.features.map((feature, index) => (
        <li key={feature.title} className={itemClassName}>
          {art?.[index] && <div className={artClassName}>{art[index]}</div>}
          <div className="px-6 py-6">
            <h3 className="font-lp-title text-[20px] leading-[1.5] font-bold">{feature.title}</h3>
            <p className="mt-1.5 text-lp-sub">{feature.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** アプリの画面。主役にはせず、ページの後ろのほうに置く。スマホでは横に送って見る。 */
export function Screens({
  page,
  imageClassName = "rounded-[16px] shadow-lp",
}: DesignProps & { imageClassName?: string }) {
  if (page.screens.length === 0) return null;
  return (
    <ul className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-6 md:mx-auto md:max-w-[720px] md:justify-center md:overflow-visible md:px-0 lg:gap-7">
      {page.screens.map((screen) => (
        <li key={screen.src} className="w-[62%] shrink-0 snap-start md:w-auto md:shrink">
          <img
            src={screen.src}
            alt={screen.alt}
            width={480}
            height={1043}
            loading="lazy"
            decoding="async"
            className={`block h-auto w-full ${imageClassName}`}
          />
        </li>
      ))}
    </ul>
  );
}

export function Facts({ page }: DesignProps) {
  return (
    <dl className="border-t border-lp-line">
      {page.facts.map((fact) => (
        <div
          key={fact.label}
          className="grid gap-x-6 border-b border-lp-line py-4 sm:grid-cols-[9em_1fr]"
        >
          <dt className="font-bold">{fact.label}</dt>
          <dd className="text-lp-sub">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Faqs({
  page,
  itemClassName = "border-b border-lp-line py-5",
}: DesignProps & { itemClassName?: string }) {
  return (
    <div>
      {page.faqs.map((faq) => (
        <div key={faq.question} className={itemClassName}>
          <h3 className="leading-stack font-bold">{faq.question}</h3>
          <p className="mt-1.5 text-lp-sub">{faq.answer}</p>
        </div>
      ))}
    </div>
  );
}

/** 料金と、よくある質問。広い画面では横に並べる。 */
export function FactsAndFaqs({ page, className = "" }: DesignProps & { className?: string }) {
  return (
    <div className={`grid gap-16 lg:grid-cols-2 lg:gap-14 ${className}`}>
      <section>
        <Heading className="mb-6">{page.pitch.headings.facts}</Heading>
        <Facts page={page} />
      </section>
      <section>
        <Heading className="mb-6">{page.pitch.headings.faqs}</Heading>
        <Faqs page={page} itemClassName="border-t border-lp-line py-4 last:border-b" />
      </section>
    </div>
  );
}

/** ページの終わりの呼びかけと、リンク。 */
export function Closing({
  page,
  buttonClassName,
  titleClassName = "text-lp-close",
}: DesignProps & { buttonClassName?: string; titleClassName?: string }) {
  const link =
    "inline-flex min-h-11 items-center underline decoration-current/40 underline-offset-4 hover:decoration-current";
  return (
    <div className="flex flex-col items-center text-center">
      <p className={`font-lp ${titleClassName}`}>
        <Lines lines={page.pitch.closing} />
      </p>
      <StoreButtons page={page} className="mt-8 justify-center" buttonClassName={buttonClassName} />
      <Points page={page} className="mt-5 justify-center" />
      <p className="mt-10 flex flex-wrap justify-center gap-x-7 text-note">
        {page.privacyHref && (
          <a href={page.privacyHref} className={link}>
            {page.name}のプライバシーポリシー
          </a>
        )}
        <Link href="/" prefetch={false} className={link}>
          ほかのアプリを見る
        </Link>
      </p>
    </div>
  );
}
