import { NotFoundPage } from "@/features/not-found";
import { notFoundMetadata } from "@/shared/metadata";

export const metadata = notFoundMetadata;

export default function NotFound() {
  return (
    <div className="wrap">
      <NotFoundPage />
    </div>
  );
}
