/**
 * "Next session 3:00 PM, starts in 18:37" for the Fashion Brand Masterclass (Abdul, 9 Nov 2026: show the
 * timer on the masterclass page wherever it fits). Times come from src/lib/masterclassSessions.ts, the
 * same source as the announcement bar. Space is reserved before the time renders, so nothing shifts.
 */
import { cn } from "@/lib/utils";
import { countdown, istClock, MASTERCLASS_SCHEDULE, useMasterclassSession } from "@/lib/masterclassSessions";

export function NextSession({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const state = useMasterclassSession();
  if (!MASTERCLASS_SCHEDULE.on) return null;
  const dark = tone === "dark";
  return (
    <p
      role="timer"
      aria-live="off"
      className={cn(
        "inline-flex min-h-8 items-center gap-2 text-sm leading-snug",
        dark ? "text-[#FBFAF9]/80" : "text-muted-foreground",
        className,
      )}
    >
      <span className="h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
      {!state ? (
        <span className="invisible">Next session 00:00 PM, starts in 00:00</span>
      ) : state.live ? (
        <span>
          Session on now. <span className={cn("font-semibold", dark ? "text-[#FBFAF9]" : "text-foreground")}>Join by {istClock(state.joinBy!)}</span>
        </span>
      ) : (
        <span>
          Next session {istClock(state.at)}, starts in{" "}
          <span className={cn("font-semibold tabular-nums", dark ? "text-[#FBFAF9]" : "text-foreground")}>{countdown(state.msToStart)}</span>
        </span>
      )}
    </p>
  );
}
