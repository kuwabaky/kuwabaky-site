import { AppsSection } from "@/features/apps";
import { ContactSection } from "@/features/contact";
import { ExtensionsSection } from "@/features/extensions";
import { Hero } from "@/features/hero";
import { SiteFooter } from "@/features/site-footer";
import { TechStackSection } from "@/features/tech-stack";
import { homeMetadata } from "@/shared/metadata";
import { PersonJsonLd } from "@/shared/structured-data";
import { PageShell } from "@/shared/ui/page-shell";

export const metadata = homeMetadata;

export default function HomePage() {
  return (
    <>
      <PageShell>
        <main>
          <Hero />
          <AppsSection />
          <ExtensionsSection />
          <TechStackSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </PageShell>
      <PersonJsonLd />
    </>
  );
}
