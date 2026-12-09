import { AppsSection } from "@/features/apps";
import { ContactSection } from "@/features/contact";
import { Hero } from "@/features/hero";
import { SiteFooter } from "@/features/site-footer";
import { TechStackSection } from "@/features/tech-stack";
import { homeMetadata } from "@/shared/metadata";
import { PersonJsonLd } from "@/shared/structured-data";

export const metadata = homeMetadata;

export default function HomePage() {
  return (
    <>
      <div className="wrap">
        <main>
          <Hero />
          <AppsSection />
          <TechStackSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
      <PersonJsonLd />
    </>
  );
}
