import { levels } from "./gyoreki-fish";
import { type FlowCard, flowLanes } from "./gyoreki-flow.data";

/** 段ごとの、始まりの位置と流れ方。真ん中の段だけ右へ流し、魚も右へ向ける。 */
const laneStyles = [
  { lane: "-ml-[54px]", fish: "" },
  {
    lane: "-ml-[58px] [--gy-flow-time:64s] [--gy-flow-way:reverse]",
    fish: "-scale-x-100",
  },
  { lane: "-ml-[66px] [--gy-flow-time:38s]", fish: "" },
] as const;

/** 魚の揺れをそろえないための、始まりのずれ。 */
const swimDelays = ["0s", "-0.7s", "-1.1s"] as const;

const levelText = {
  ate: "text-[#1f5570]",
  cooked: "text-[#2f3b46]",
  cut: "text-[#4e3500]",
  caught: "text-[#3a2858]",
} as const;

function Card({ card, index, fish }: { card: FlowCard; index: number; fish: string }) {
  return (
    <li className="relative mr-3 h-[116px] w-[162px] shrink-0 rounded-[22px] bg-white font-lp shadow-[0_3px_0_rgb(18_59_83/0.08)] lg:mr-4 lg:h-[150px] lg:w-[220px] lg:rounded-[26px]">
      <img
        src={`/lp/gyoreki/card/fish-${card.id}.webp`}
        alt=""
        width={138}
        height={66}
        decoding="async"
        className={`absolute top-2 left-3 h-[66px] w-[138px] object-contain motion-safe:animate-gy-swim lg:top-3 lg:left-4 lg:h-[90px] lg:w-[188px] ${fish}`}
        style={{ animationDelay: swimDelays[index % swimDelays.length] }}
      />
      <span className="absolute bottom-[13px] left-[13px] text-[13px] leading-5 whitespace-nowrap lg:bottom-[17px] lg:left-[18px] lg:text-[16px]">
        {card.name}
      </span>
      <span
        className={`absolute right-2.5 bottom-[11px] rounded-full px-2 text-[11.5px] leading-6 whitespace-nowrap lg:right-3.5 lg:bottom-[13px] lg:px-[11px] lg:text-[13px] lg:leading-7 ${levels[card.level].bg} ${levelText[card.level]}`}
      >
        {levels[card.level].name}
      </span>
    </li>
  );
}

/** 魚ごとの経験のカードが、3段で流れ続ける絵。押すと止まり、もう一度押すと動く。 */
export function GyorekiFlow() {
  return (
    <label className="group block cursor-pointer has-focus-visible:outline-3 has-focus-visible:-outline-offset-3 has-focus-visible:outline-gy-ink">
      <input type="checkbox" className="sr-only" aria-label="カードの動きを停止" />
      <div aria-hidden="true" className="grid gap-3 lg:gap-4">
        {flowLanes.map((cards, lane) => (
          <div
            key={cards[0].id}
            className={`flex w-max group-has-checked:[animation-play-state:paused] motion-safe:animate-gy-flow group-has-checked:[&_img]:[animation-play-state:paused] ${laneStyles[lane].lane}`}
          >
            {[0, 1, 2].map((copy) => (
              <ul key={copy} className="flex shrink-0">
                {cards.map((card, index) => (
                  <Card key={card.id} card={card} index={index} fish={laneStyles[lane].fish} />
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </label>
  );
}
