/** 見開きの右側を基準に描き、広い画面では波の続きを左ページまで見せる。 */
function Sky() {
  return (
    <svg
      viewBox="0 0 420 360"
      width="420"
      height="360"
      className="absolute inset-0 size-full overflow-visible"
    >
      <circle cx="298" cy="112" r="77" className="fill-gyoreki-sun" />
      <g fill="#f8e9c3">
        <path
          className="lg:hidden"
          d="M-120 57H-6a4 4 0 0 0 0-8h-17a3 3 0 0 1 0-6h61a4 4 0 0 0 0-8h-56a3 3 0 0 1 0-6H2a4 4 0 0 0 0-8h-48a4 4 0 0 0 0 8h10a3 3 0 0 1 0 6h-84Z"
        />
        <path d="M500 97H390a4 4 0 0 1 0-8h13a3 3 0 0 0 0-6h-62a4 4 0 0 1 0-8h78a3 3 0 0 0 0-6h-29a4 4 0 0 1 0-8h110a4 4 0 0 1 0 8h-26a3 3 0 0 0 0 6h-11a4 4 0 0 0 0 8h37a3 3 0 0 1 0 6Z" />
        <rect x="372" y="61" width="10" height="8" rx="4" />
      </g>
      <path
        className="fill-gyoreki-paper"
        d="M215 58h58a3 3 0 0 1 0 6h-58zm84 34h99v5h-99a2.5 2.5 0 0 1 0-5m11-17h48v8h-48a4 4 0 0 1 0-8"
      />
      <g className="fill-gyoreki-ink">
        <path d="M59 23q13-1 21 6Q87 17 105 15 90 20 81 36 71 26 59 23" />
        <path d="M113 10q9-1 14 4 6-6 17-4-12 1-17 9-5-6-14-9" />
        <path d="M29 60q9-3 14 1 3-7 13-10-8 5-12 14-7-5-15-5" />
      </g>
      <g fill="#50b9b8">
        <path d="M29 155Q27 124 5 107q27 7 31 38c1 10-6 12-7 10M41 139q-6-27 3-40-2 18 4 30c4 9-4 16-7 10M377 143q7-26 33-34-19 14-24 33c-3 9-12 11-9 1" />
        <circle cx="23" cy="93" r="4" />
        <circle cx="53" cy="158" r="5" />
        <circle cx="396" cy="103" r="2" />
        <circle cx="391" cy="135" r="3" />
      </g>
    </svg>
  );
}

function Surf() {
  return (
    <svg
      viewBox="0 0 420 360"
      width="420"
      height="360"
      className="absolute inset-0 size-full overflow-visible"
    >
      {/* 遠くのうねり、波頭の白、手前の海。 */}
      <path
        fill="#85d9cf"
        d="M-2000 292Q-490 271-324 284C-71 308-110 138 6 157Q48 190 88 173T218 187Q302 224 362 153T490 177Q565 270 741 230T2000 240V360H-2000Z"
      />
      <path
        fill="#30a8ad"
        d="M-2000 310Q-690 269-361 302C-70 332-110 169-8 156q42 10 58 49 20 42 135 9Q252 184 321 199c50 13 51-59 126-49Q588 270 829 241T2000 262V360H-2000Z"
      />
      <path
        className="fill-gyoreki-paper"
        d="M-617 303c400 48 477 10 553-109q39-67 76-18 16-4 18 13 14-1 18 14 28 38 117 12Q98 260-19 209C-90 252-152 426-617 340Z"
      />
      <path
        className="fill-gyoreki-paper"
        d="M157 233c84 5 148-21 185-57q15-21 31-15c12-23 44-19 52-8 43-21 91 27 152 36q-58 113-420 44"
      />
      <path
        fill="#18788d"
        d="M-2000 335Q-823 275-597 322C-51 417-145 182-19 166q31-2 40 33-16-19-32-12 21 3 43 32Q74 259 182 224C294 188 355 271 420 189q60-49 136 31T2000 249V362H-2000Z"
      />
      <path
        fill="#35b0b2"
        d="M177 232q105-4 177-51 26-20 38-14-9 0-14 13 30-28 71-14 66 56 185 75L317 278Z"
      />
      <path
        className="fill-gyoreki-sea"
        d="M-2000 346Q-950 286-600 332C-25 428-125 171-17 176q-30 6-42 40 32-36 59-24-39 2-43 34Q-6 194 34 230q28 27 99 19c136-13 165-51 211-48-4 1-9 4-15 10 44-17 65-25 107-19Q507 202 570 248T2000 276V365H-2000Z"
      />
      <g fill="none" strokeLinecap="round">
        <path
          stroke="#78d1cc"
          strokeWidth="2"
          d="M-228 331Q-147 312-101 254M-147 302q42-31 69-78M-142 328q26-14 47-46M-104 306q66-103 108-70M-28 229q26-2 59 23t102 12M232 252q50-16 81-34M277 246q108-64 184-39M360 228q62-25 115-6"
        />
        <path
          className="stroke-gyoreki-paper"
          strokeWidth="3"
          d="M-19 195q16 1 22 8M9 208q25 5 42 20M72 231q24 3 55-6M245 217q53-11 74-30M310 211q53-19 65-41M404 131q25-4 47 10"
        />
        <path
          stroke="#268099"
          strokeWidth="1.6"
          d="M-473 330Q-172 374-97 302T0 255t100 31M-86 309q51-48 100-30M194 282q51-9 108-39M360 244q46-22 106-3M391 250q44-8 75 1"
        />
      </g>
      <g className="fill-gyoreki-paper">
        <circle cx="-21" cy="150" r="6" />
        <circle cx="10" cy="147" r="4" />
        <circle cx="35" cy="173" r="6" />
        <circle cx="59" cy="195" r="3" />
        <circle cx="365" cy="148" r="5" />
        <circle cx="352" cy="161" r="2.5" />
        <circle cx="399" cy="139" r="4" />
      </g>
      <g
        className="motion-safe:animate-gyoreki-bubbles"
        fill="none"
        stroke="#90dcd6"
        strokeWidth="1.8"
      >
        <circle cx="39" cy="234" r="6" />
        <circle cx="48" cy="248" r="2.5" />
        <circle cx="216" cy="246" r="5" />
        <circle cx="231" cy="234" r="3" />
        <circle cx="231" cy="265" r="2" />
        <circle cx="371" cy="218" r="4" />
        <circle cx="352" cy="238" r="7" />
      </g>
      <g fill="#40889a">
        <defs>
          <path id="gyoreki-school" d="M0 0Q9-8 20-1l6-4-2 5 2 5-6-4Q9 8 0 0" />
        </defs>
        <use href="#gyoreki-school" transform="translate(20 313) rotate(-12) scale(.8)" />
        <use href="#gyoreki-school" transform="translate(52 321) rotate(-12)" />
        <use href="#gyoreki-school" transform="translate(87 333) rotate(-12) scale(.7)" />
        <use href="#gyoreki-school" transform="translate(96 314) rotate(-12) scale(.85)" />
        <use href="#gyoreki-school" transform="translate(144 327) rotate(-12) scale(.6)" />
        <use href="#gyoreki-school" transform="translate(181 311) rotate(-12) scale(.6)" />
      </g>
    </svg>
  );
}

export function GyorekiSea() {
  return (
    <div aria-hidden="true" className="relative aspect-7/6 w-full">
      <Sky />
      <img
        width="640"
        height="309"
        alt=""
        fetchPriority="high"
        src="/lp/gyoreki/fish-0001.webp"
        srcSet="/lp/gyoreki/small/fish-0001.webp 360w, /lp/gyoreki/fish-0001.webp 640w"
        sizes="(max-width: 576px) 76vw, 500px"
        className="absolute top-[14%] left-[12%] w-[76%] rotate-17"
      />
      <Surf />
      <img
        width="640"
        height="366"
        alt=""
        src="/lp/gyoreki/fish-0012.webp"
        srcSet="/lp/gyoreki/small/fish-0012.webp 360w, /lp/gyoreki/fish-0012.webp 640w"
        sizes="(max-width: 576px) 39vw, 256px"
        fetchPriority="low"
        className="absolute top-[56%] left-[12%] w-[38%] -scale-x-100 -rotate-12"
      />
      <img
        width="640"
        height="254"
        alt=""
        src="/lp/gyoreki/fish-0002.webp"
        srcSet="/lp/gyoreki/small/fish-0002.webp 360w, /lp/gyoreki/fish-0002.webp 640w"
        sizes="(max-width: 576px) 39vw, 256px"
        fetchPriority="low"
        className="absolute top-[73%] left-[57%] w-[39%] -rotate-10"
      />
    </div>
  );
}
