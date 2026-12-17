import { CoffeeCup, BuyMeACoffeeIcon, KofiIcon, NoteIcon } from "./support-icons";

const serviceLink =
  "flex min-w-0 items-center justify-center gap-2 rounded-xl bg-white px-2 py-3 text-center text-note leading-tight font-semibold tracking-normal text-balance transition-shadow hover:ring-2 hover:ring-[#a8d8c6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155e50] mobile:flex-col mobile:justify-start mobile:gap-1.5 mobile:px-1 mobile:text-meta";

export function SupportSection() {
  return (
    <section
      id="support"
      aria-labelledby="coffee"
      className="mb-16 scroll-mt-12 rounded-[20px] bg-[#dff5e9] p-8 leading-stack text-[#19322d] mobile:px-4 mobile:py-5"
    >
      <div className="grid grid-cols-[minmax(0,1fr)_32%] items-center gap-x-[3%] gap-y-3 mobile:grid-cols-[minmax(0,1fr)_28%]">
        <div>
          <h2 id="coffee" className="text-note font-semibold tracking-label text-[#155e50]">
            開発者を応援
          </h2>
          <p className="mt-1 text-sm text-balance text-[#30564b] mobile:text-note">
            いつも使ってくれて、ありがとうございます。
          </p>
          <h3 className="mt-4 text-2xl leading-snug font-bold tracking-tight mobile:mt-3 mobile:text-lg">
            コーヒー1杯で応援
          </h3>
        </div>
        <CoffeeCup />
        <div className="text-note text-[#30564b] mobile:col-span-2">
          <p>
            支援は任意で、開発と保守に役立てます。全機能は無料で、支援者限定の特典はありません。
          </p>
          <p lang="en" className="mt-2 text-meta tracking-normal">
            Optional tips support development and maintenance. All features are free, with no
            special perks for supporters.
          </p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3 mobile:mt-5 mobile:gap-1.5">
        <a
          href="https://note.com/kuwabaky/n/n2bb3d1ebb333"
          className={serviceLink}
          rel="noreferrer"
          aria-describedby="note-tip"
        >
          <NoteIcon />
          <span>note</span>
        </a>
        <a href="https://ko-fi.com/kuwabaky" className={serviceLink} rel="noreferrer">
          <KofiIcon />
          <span>Ko-fi</span>
        </a>
        <a href="https://buymeacoffee.com/kuwabaky" className={serviceLink} rel="noreferrer">
          <BuyMeACoffeeIcon />
          <span lang="en">Buy Me a Coffee</span>
        </a>
      </div>
      <p
        id="note-tip"
        className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-meta tracking-normal text-[#416358]"
      >
        <span>noteは記事末尾の「チップで応援する」から。</span>
        <span lang="en">Sign in to note to tip at the end of the article.</span>
      </p>
    </section>
  );
}
