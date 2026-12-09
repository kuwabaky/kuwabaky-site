import type { ReactNode } from "react";

type Props = {
  /** 見出しの id。section の aria-labelledby にも使う。 */
  id: string;
  title: string;
  children: ReactNode;
};

export function Section({ id, title, children }: Props) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}
