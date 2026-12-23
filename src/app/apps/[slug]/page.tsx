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
  const Design = designs[page.slug];
  if (Design) {
    return (
      <>
        <main>
          <Design page={page} />
        </main>
        <div
          className={
            page.slug === "gyoreki"
              ? "bg-gyoreki-sea px-5 pt-6 pb-12 motion-reduce:[&_*]:transition-none [&_a:hover]:text-white [&_footer]:justify-center [&_footer]:text-white [&_footer>div]:items-center motion-reduce:[&_img]:pointer-events-none [&_svg]:fill-white [&_svg]:opacity-85 motion-reduce:[&_svg]:translate-none! [&_ul]:gap-0 [&_ul_a]:m-0 [&_ul_a]:grid [&_ul_a]:size-11 [&_ul_a]:place-items-center"
              : "mx-auto max-w-page px-6 pt-10 pb-14 mobile:px-5 mobile:pb-12"
          }
        >
          <SiteFooter />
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
