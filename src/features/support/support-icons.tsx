import { snsLinks } from "@/shared/sns";
import { SvgIcon } from "@/shared/ui/svg-icon";

const note = snsLinks.find(({ label }) => label === "note");

export function NoteIcon() {
  return (
    <span
      aria-hidden="true"
      className="grid size-9 shrink-0 place-items-center rounded-xl bg-white ring-1 ring-black/10 ring-inset mobile:size-8"
    >
      {note && <SvgIcon icon={note.icon} className="size-4.5 fill-black mobile:size-4" />}
    </span>
  );
}

export function KofiIcon() {
  return (
    <svg className="size-9 shrink-0 mobile:size-8" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#c8edff" />
      <path d="M25 14h3a5 5 0 0 1 0 10h-4" stroke="#224758" fill="none" strokeWidth="2.4" />
      <path
        d="M8 13h18v10a6 6 0 0 1-6 6h-6a6 6 0 0 1-6-6Z"
        fill="#fff"
        stroke="#224758"
        strokeWidth="2.1"
      />
      <path d="M17 25q-8-6-4-8 2-1 4 1 2-2 4-1 4 2-4 8Z" fill="#ec5858" />
    </svg>
  );
}

export function BuyMeACoffeeIcon() {
  return (
    <svg className="size-9 shrink-0 mobile:size-8" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#ffdf60" />
      <g stroke="#252d2a" strokeWidth="2.1" strokeLinejoin="round">
        <path d="M12 14h16l-3 17H15Z" fill="#fff" />
        <path d="m10 14 2-5h16l2 5Z" />
        <path d="m13 19 14-1-1 6-12 1Z" fill="#ffdf60" />
      </g>
    </svg>
  );
}

export function CoffeeCup() {
  return (
    <svg
      viewBox="0 0 232 208"
      aria-hidden="true"
      className="col-start-2 row-start-1 row-end-3 w-full mobile:row-end-2"
    >
      <ellipse cx="116" cy="178" rx="93" ry="13" fill="#b7ddcc" />
      <g
        stroke="#193c36"
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeWidth="3.5"
        fill="#fffef9"
      >
        <path d="M160 89q39-21 46 3 8 37-49 53l3-14q39-15 33-32-3-10-30 3z" />
        <path d="M29 161q80-15 161 0-11 21-78 21t-83-21Z" fill="#ffe3a1" />
        <path d="M46 76q0 86 37 90 23 5 48 0 41-4 39-90Z" />
        <ellipse cx="108" cy="76" rx="62" ry="16" />
        <path d="M55 84q14-20 66-15 27 2 40 15-55 16-106 0Z" fill="#85563e" strokeWidth="2" />
        <path d="M89 53c-19-19 17-18 3-37M116 49c-16-13 12-15 5-29" fill="none" stroke="#468574" />
        <path
          fill="#ffada3"
          strokeWidth="2.5"
          d="M166 42q-18-16-8-21 5-2 8 4 6-11 12-4 5 7-12 21Z"
        />
        <path d="M24 94v13m-6-6.5h12m170-42v10m-5-5h10" stroke="#378674" strokeWidth="3" />
      </g>
      <svg x="72" y="89" width="72" height="72" viewBox="0 0 120 120">
        <clipPath id="support-shrimp">
          <path d="M21 50 C33 27 62 11 84 20 C107 28 123 59 110 79 C94 107 39 111 20 81 C3 92 -1 77 10 66 C-1 54 5 39 21 50Z" />
        </clipPath>
        <image href="/icons/me.png" width="120" height="120" clipPath="url(#support-shrimp)" />
      </svg>
    </svg>
  );
}
