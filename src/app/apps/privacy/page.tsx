import { AppPrivacy, appPrivacyMetadata } from "@/features/app-privacy";
import { SiteFooter } from "@/features/site-footer";
import { PageShell } from "@/shared/ui/page-shell";

export const metadata = appPrivacyMetadata;

export default function AppPrivacyPage() {
  return (
    <PageShell>
      <main>
        <AppPrivacy />
      </main>
      <SiteFooter />
    </PageShell>
  );
}
