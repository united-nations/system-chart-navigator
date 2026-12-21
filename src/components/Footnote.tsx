import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { footnoteDefinitions } from "@/lib/constants";
import { focusRing, footnoteMark, footnoteMarkTouch } from "@/lib/styles";
import { useCanHover } from "@/lib/useCanHover";

interface FootnoteProps {
  footnoteNumbers: number[];
}

const contentClass =
  "w-fit max-w-xs border border-slate-200 bg-white px-2.5 py-1.5 text-left text-slate-800 shadow-lg";

function Notes({ footnoteNumbers }: FootnoteProps) {
  return (
    <div className="text-left text-xs leading-snug text-wrap">
      <div className="space-y-1.5">
        {footnoteNumbers.map((num) => (
          <div key={num} className="flex items-start gap-2">
            <span className="flex-shrink-0 font-medium">{num}</span>
            <span className="text-wrap">{footnoteDefinitions[num]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * A Chart footnote mark. With a mouse, hovering it (or keyboard focus) shows
 * the note in a tooltip. On a touch screen, where tooltips do not open, a tap
 * opens the note in a popover; a tap outside or Escape closes it.
 */
export default function Footnote({ footnoteNumbers }: FootnoteProps) {
  const canHover = useCanHover();
  const label = footnoteNumbers.join(",");

  if (!canHover) {
    return (
      <Popover>
        <sup className={footnoteMarkTouch}>
          <PopoverTrigger
            aria-label={`Chart note ${label}`}
            // The tap area grows up, down and to the right only: to the left it
            // would cover the end of the heading button before the mark
            className={`relative cursor-pointer touch-manipulation rounded-sm leading-none after:absolute after:-inset-y-1.5 after:right-[-0.375rem] after:left-0 after:content-[''] ${focusRing}`}
          >
            {label}
          </PopoverTrigger>
        </sup>
        <PopoverContent
          side="top"
          sideOffset={8}
          collisionPadding={12}
          hideWhenDetached
          className={contentClass}
        >
          <Notes footnoteNumbers={footnoteNumbers} />
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Tooltip delayDuration={50} disableHoverableContent>
      <TooltipTrigger asChild>
        <sup tabIndex={0} className={footnoteMark}>
          {label}
        </sup>
      </TooltipTrigger>
      <TooltipContent
        side="top"
        align="center"
        sideOffset={8}
        className={contentClass}
        hideWhenDetached
        avoidCollisions={true}
        collisionPadding={12}
      >
        <Notes footnoteNumbers={footnoteNumbers} />
      </TooltipContent>
    </Tooltip>
  );
}
