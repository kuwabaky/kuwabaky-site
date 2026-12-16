import { PrivacyDirectory, privacyDirectoryMetadata } from "@/features/privacy-directory";
import { SiteFooter } from "@/features/site-footer";
import { PageShell } from "@/shared/ui/page-shell";

export const metadata = privacyDirectoryMetadata;

export default function PrivacyPage() {
  return (
    <PageShell>
      <main>
        <PrivacyDirectory />
      </main>
      <SiteFooter />
    </PageShell>
  );
}
