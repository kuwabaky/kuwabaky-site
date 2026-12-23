import { GoArrow } from "@/shared/ui/go-arrow";

type Props = {
  name: string;
  description: string;
  href: string;
  icon: string;
};

/** App Store で入手できるアプリの1行。アイコン、名前と一言、矢印を並べる。 */
export function AppRow({ name, description, href, icon }: Props) {
  return (
    <li className="border-b border-line">
      <a
        href={href}
        className="group grid grid-cols-[48px_1fr_auto] items-center gap-4 py-4 mobile:py-3.5"
      >
        <img
          src={icon}
          alt=""
          width={48}
          height={48}
          className="block size-12 rounded-icon shadow-icon"
        />
        <span className="flex flex-col leading-stack">
          <span className="font-medium group-hover:underline group-hover:decoration-1 group-hover:underline-offset-5">
            {name}
          </span>
          <span className="text-note text-sub">{description}</span>
        </span>
        <GoArrow />
      </a>
    </li>
  );
}
