import { notFound } from "next/navigation";

import { AppPage, appPageMetadata, appPages } from "@/features/app-pages";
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
  return (
    <PageShell>
      <main>
        <AppPage page={page} />
      </main>
      <SiteFooter />
    </PageShell>
  );
}
