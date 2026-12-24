import treeSvg from "./tree.svg?raw";
import reindeerSvg from "./reindeer.svg?raw";
import gingerbreadSvg from "./gingerbread.svg?raw";
import candyCaneSvg from "./candy-cane.svg?raw";
import baubleSvg from "./bauble.svg?raw";
import stockingSvg from "./stocking.svg?raw";
import bellSvg from "./bell.svg?raw";
import giftSvg from "./gift.svg?raw";
import hollySvg from "./holly.svg?raw";
import mittenSvg from "./mitten.svg?raw";
import snowflakeSvg from "./snowflake.svg?raw";
import starSvg from "./star.svg?raw";

function makeIcon(raw: string) {
  return function WinterSvgIcon({ className = "" }: { className?: string }) {
    return (
      <span
        className={`winter-icon ${className}`}
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: raw }}
      />
    );
  };
}

export const winterIcons = {
  tree: makeIcon(treeSvg),
  reindeer: makeIcon(reindeerSvg),
  gingerbread: makeIcon(gingerbreadSvg),
  candyCane: makeIcon(candyCaneSvg),
  bauble: makeIcon(baubleSvg),
  stocking: makeIcon(stockingSvg),
  bell: makeIcon(bellSvg),
  gift: makeIcon(giftSvg),
  holly: makeIcon(hollySvg),
  mitten: makeIcon(mittenSvg),
  snowflake: makeIcon(snowflakeSvg),
  star: makeIcon(starSvg),
} as const;

export type WinterIconRole = keyof typeof winterIcons;
