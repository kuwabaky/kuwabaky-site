import { site } from "./site";
import { snsLinks } from "./sns";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: `${site.url}/`,
  sameAs: snsLinks.map((link) => link.href),
};

/** JSON-LD を1つ置く。`<` を逃がして、script の中で閉じられないようにする。 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** トップに置く Person の JSON-LD。 */
export function PersonJsonLd() {
  return <JsonLd data={person} />;
}
