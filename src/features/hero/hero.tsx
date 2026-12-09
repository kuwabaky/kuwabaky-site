import { Lead } from "@/shared/ui/lead";

import { hero } from "./hero.data";

export function Hero() {
  return (
    <>
      <Lead lines={hero.leadLines} />
      <p className="mb-30 max-w-about text-sub">{hero.about}</p>
    </>
  );
}
