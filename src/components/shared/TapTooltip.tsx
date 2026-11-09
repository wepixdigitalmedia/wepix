import { useState } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

/**
 * A word with a translation bubble. Hover opens it on a laptop; a tap opens and closes it on a
 * phone (plain Radix tooltips never open on touch).
 */
export function TapTooltip({ word, meaning, className }: { word: string; meaning: string; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip open={open} onOpenChange={setOpen}>
        <TooltipTrigger asChild>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={`${word}: ${meaning}`}
            className={`cursor-help font-medium text-foreground transition-colors hover:text-primary underline decoration-dotted decoration-muted-foreground/50 underline-offset-4 ${className || ""}`}
          >
            {word}
          </button>
        </TooltipTrigger>
        <TooltipContent side="top" align="center" className="bg-foreground text-background font-sans p-3 shadow-xl">
          <p className="text-xs md:text-sm font-semibold max-w-[250px] text-center">{meaning}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
