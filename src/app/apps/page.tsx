import { ToolsDirectory, toolsDirectoryMetadata } from "@/features/apps";
import { SiteFooter } from "@/features/site-footer";
import { PageShell } from "@/shared/ui/page-shell";

export const metadata = toolsDirectoryMetadata;

export default function ToolsPage() {
  return (
    <PageShell>
      <main>
        <ToolsDirectory />
      </main>
      <SiteFooter />
    </PageShell>
  );
}
