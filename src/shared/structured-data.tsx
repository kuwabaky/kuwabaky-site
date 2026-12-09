import { site } from "./site";
import { snsLinks } from "./sns";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: `${site.url}/`,
  sameAs: snsLinks.map((link) => link.href),
};

/** トップに置く Person の JSON-LD。`<` を逃がして、script の中で閉じられないようにする。 */
export function PersonJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
    />
  );
}
