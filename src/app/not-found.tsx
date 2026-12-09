import { NotFoundPage } from "@/features/not-found";
import { notFoundMetadata } from "@/shared/metadata";
import { PageShell } from "@/shared/ui/page-shell";

export const metadata = notFoundMetadata;

export default function NotFound() {
  return (
    <PageShell>
      <NotFoundPage />
    </PageShell>
  );
}
