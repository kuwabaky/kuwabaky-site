import type { ReactNode } from "react";

/** ページの枠。幅と上下左右の余白を決める。 */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-page px-6 pt-page-top pb-14 mobile:px-5 mobile:pt-24 mobile:pb-12">
      {children}
    </div>
  );
}
