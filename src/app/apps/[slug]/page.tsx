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
  const design = designs[page.slug];
  if (design) {
    return (
      <>
        <main>
          <design.Page page={page} />
        </main>
        <div className={design.footer}>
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
