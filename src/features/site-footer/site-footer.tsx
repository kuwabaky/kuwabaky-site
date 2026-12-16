import Link from "next/link";

import { snsLinks } from "@/shared/sns";
import { SvgIcon } from "@/shared/ui/svg-icon";

import { footer } from "./site-footer.data";

export function SiteFooter() {
  return (
    <footer className="flex justify-end text-meta tracking-meta text-sub">
      <div className="flex flex-col items-end gap-3.5">
        <ul className="flex items-center gap-4.5">
          {snsLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-label={link.label}
                title={link.label}
                className="group -m-1 block p-1"
              >
                <SvgIcon
                  icon={link.icon}
                  className="block fill-ink opacity-55 transition-[opacity,translate] group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </a>
            </li>
          ))}
        </ul>
        <Link
          className="inline-flex min-h-11 items-center text-meta underline underline-offset-4 hover:text-ink"
          href="/privacy/"
          prefetch={false}
        >
          プライバシーポリシー
        </Link>
        <div className="flex items-center gap-3">
          <img
            src={footer.avatar}
            alt=""
            width={28}
            height={28}
            className="block size-7 rounded-full transition-transform duration-400 ease-pop hover:scale-108 hover:-rotate-12"
          />
          <small className="text-meta">{footer.copyright}</small>
        </div>
      </div>
    </footer>
  );
}
