import { snsLinks } from "@/shared/sns";
import { SvgIcon } from "@/shared/ui/svg-icon";

import { footer } from "./site-footer.data";

export function SiteFooter() {
  return (
    <footer>
      <div className="end">
        <ul className="sns">
          {snsLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} aria-label={link.label} title={link.label}>
                <SvgIcon icon={link.icon} />
              </a>
            </li>
          ))}
        </ul>
        <div className="who">
          <img className="me" src={footer.avatar} alt="" width={28} height={28} />
          <small>{footer.copyright}</small>
        </div>
      </div>
    </footer>
  );
}
