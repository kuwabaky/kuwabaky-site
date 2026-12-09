import type { ReactNode } from "react";

type Props = {
  /** 見出しの id。section の aria-labelledby にも使う。 */
  id: string;
  title: string;
  children: ReactNode;
};

export function Section({ id, title, children }: Props) {
  return (
    <section aria-labelledby={id} className="mb-24">
      <h2
        id={id}
        className="border-b border-line pb-4 text-meta font-medium tracking-heading text-sub"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
