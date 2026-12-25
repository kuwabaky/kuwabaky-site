import Link from "next/link";

import { site } from "@/shared/site";
import { JsonLd } from "@/shared/structured-data";
import { Section } from "@/shared/ui/section";

import type { AppPage as AppPageData } from "./types";

/** 構造化データ。画面に出している事だけを書く。評価の数は変わるので入れない。 */
export function AppPageJsonLd({ page }: { page: AppPageData }) {
  return (
    <>
      <JsonLd data={toJsonLd(page)} />
      <JsonLd data={toFaqJsonLd(page)} />
    </>
  );
}

/** ページに出している「よくある質問」と同じ文。 */
function toFaqJsonLd(page: AppPageData) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

function toJsonLd(page: AppPageData) {
  const url = `${site.url}/apps/${page.slug}/`;
  return {
    "@context": "https://schema.org",
    "@type": page.schema.type,
    name: page.name,
    ...(page.reading && { alternateName: page.reading }),
    description: page.summary,
    url,
    image: `${site.url}${page.icon}`,
    ...(page.screens.length > 0 && {
      screenshot: page.screens.map((screen) => `${site.url}${screen.src}`),
    }),
    applicationCategory: page.schema.category,
    operatingSystem: page.schema.operatingSystem,
    offers: { "@type": "Offer", price: 0, priceCurrency: "JPY" },
    installUrl: page.stores.map((store) => store.href),
    sameAs: page.stores.map((store) => store.href),
    author: { "@type": "Person", name: site.name, url: `${site.url}/` },
  };
}

/** ストアへ進むボタン。ブラウザごとに分かれるときは、スマホで2つずつ並べる。 */
function StoreButtons({ page }: { page: AppPageData }) {
  const layout = page.stores.length > 1 ? "flex flex-wrap mobile:grid mobile:grid-cols-2" : "flex";
  return (
    <ul className={`mt-7 gap-3 ${layout}`}>
      {page.stores.map((store) => (
        <li key={store.href}>
          <a
            href={store.href}
            aria-label={`${page.name}（${store.label}）`}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-ink px-6 font-medium text-white transition-opacity hover:opacity-80"
          >
            {store.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** デザインを作る前のアプリに使う、共通の紹介ページ。何のアプリか、画面、用途、できること、料金と対応、質問の順に並べる。 */
export function PlainAppPage({ page }: { page: AppPageData }) {
  return (
    <>
      <header className="mb-14">
        <img
          src={page.icon}
          alt=""
          width={80}
          height={80}
          className="mb-6 block size-20 rounded-icon shadow-icon"
        />
        <h1 className="mb-4 text-lead font-medium tracking-label">{page.name}</h1>
        <p className="max-w-about">{page.summary}</p>
        <StoreButtons page={page} />
      </header>

      {page.screens.length > 0 && (
        <ul className="mb-20 grid grid-cols-3 gap-4 mobile:-mx-5 mobile:flex mobile:snap-x mobile:snap-mandatory mobile:scroll-px-5 mobile:gap-3 mobile:overflow-x-auto mobile:px-5 mobile:pb-2">
          {page.screens.map((screen) => (
            <li key={screen.src} className="mobile:w-[58vw] mobile:shrink-0 mobile:snap-start">
              <img
                src={screen.src}
                alt={screen.alt}
                width={480}
                height={1043}
                className="block h-auto w-full rounded-screen shadow-icon"
              />
            </li>
          ))}
        </ul>
      )}

      {page.figure && (
        <img
          src={page.figure.src}
          alt={page.figure.alt}
          width={680}
          height={340}
          className="mb-20 block h-auto w-full"
        />
      )}

      <Section id="uses" title="こんなときに">
        <ul className="list-disc pt-5 pl-5">
          {page.uses.map((use) => (
            <li key={use}>{use}</li>
          ))}
        </ul>
      </Section>

      <Section id="features" title="できること">
        <dl>
          {page.features.map((feature) => (
            <div key={feature.title} className="border-b border-line py-5">
              <dt className="font-medium">{feature.title}</dt>
              <dd className="text-sub">{feature.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="facts" title="料金と対応環境">
        <dl>
          {page.facts.map((fact) => (
            <div
              key={fact.label}
              className="grid grid-cols-[8em_1fr] gap-4 border-b border-line py-4 mobile:grid-cols-[6.5em_1fr]"
            >
              <dt className="text-sub">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="faq" title="よくある質問">
        {page.faqs.map((faq) => (
          <div key={faq.question} className="border-b border-line py-5">
            <h3 className="font-medium">{faq.question}</h3>
            <p className="text-sub">{faq.answer}</p>
          </div>
        ))}
      </Section>

      <div className="mb-14 flex flex-col items-center text-center">
        <img
          src={page.icon}
          alt=""
          width={56}
          height={56}
          loading="lazy"
          className="mb-3 block size-14 rounded-icon shadow-icon"
        />
        <p className="font-medium">{page.name}</p>
        <StoreButtons page={page} />
      </div>

      <p className="mb-16 flex flex-wrap gap-x-6 text-note text-sub">
        {page.privacyHref && (
          <a
            href={page.privacyHref}
            className="inline-flex min-h-11 items-center underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            {page.name}のプライバシーポリシー
          </a>
        )}
        <Link
          href="/"
          prefetch={false}
          className="inline-flex min-h-11 items-center underline decoration-line underline-offset-4 hover:decoration-ink"
        >
          ほかのアプリを見る
        </Link>
      </p>
    </>
  );
}
