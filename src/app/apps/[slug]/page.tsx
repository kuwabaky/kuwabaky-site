import { notFound } from "next/navigation";

import {
  AppPageJsonLd,
  appPageMetadata,
  appPages,
  designs,
  PlainAppPage,
} from "@/features/app-pages";
import { SiteFooter } from "@/features/site-footer";
import { PageShell } from "@/shared/ui/page-shell";

type Props = { params: Promise<{ slug: string }> };

/** デザインのあるページの、フッターの外枠。ページの終わりの色に合わせる。 */
const footerGround: Readonly<Record<string, string>> = {
  // 魚歴は海の帯で終わるので、フッターも同じ海の色の上に白で置く
  gyoreki:
    "bg-gy-sea [&_footer]:text-white [&_a:hover]:text-white [&_svg]:fill-white [&_svg]:opacity-90",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return appPages.map(({ slug }) => ({ slug }));
}

async function findPage(params: Props["params"]) {
  const { slug } = await params;
  return appPages.find((page) => page.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  return appPageMetadata(await findPage(params));
}

export default async function AppIntroPage({ params }: Props) {
  const page = await findPage(params);
  const Design = designs[page.slug];
  if (Design) {
    return (
      <>
        <main>
          <Design page={page} />
        </main>
        <div className={footerGround[page.slug]}>
          <div className="mx-auto max-w-page px-6 pt-10 pb-14 mobile:px-5 mobile:pb-12">
            <SiteFooter />
          </div>
        </div>
        <AppPageJsonLd page={page} />
      </>
    );
  }
  return (
    <PageShell>
      <main>
        <PlainAppPage page={page} />
      </main>
      <SiteFooter />
      <AppPageJsonLd page={page} />
    </PageShell>
  );
}
