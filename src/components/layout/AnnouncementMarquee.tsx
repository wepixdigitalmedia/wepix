/**
 * Announcement bar above the header: the Fashion Brand Masterclass, with a countdown to the next session.
 * Built 9 Nov 2026 (Abdul: "add masterclass on header with timer upcoming", "announcement bar").
 *
 * Session times come from src/lib/masterclassSessions.ts (webinar.gg Just-in-Time sessions, every hour on
 * the hour IST, 10 minutes late join), the same source as the timers on the masterclass page.
 * Set MASTERCLASS_BAR.on to false to hide only this bar; MASTERCLASS_SCHEDULE.on hides every timer.
 *
 * Dark strip, text link only (no red button, so each screen keeps one red button). It scrolls away and the
 * header stays sticky. Hidden on the masterclass pages themselves. "Close" hides it for the rest of the day.
 */
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import { countdown, istClock, istDay, MASTERCLASS_SCHEDULE, useMasterclassSession } from "@/lib/masterclassSessions";
import { track } from "@/lib/track";

export const MASTERCLASS_BAR = {
  on: true,
  to: "/fashion/masterclass",
  price: "₹299",
} as const;

const DISMISS_KEY = "wepix-masterclass-bar-closed";

export function AnnouncementMarquee() {
  const { pathname } = useLocation();
  const [closed, setClosed] = useState(() => {
    try {
      return localStorage.getItem(DISMISS_KEY) === istDay(new Date());
    } catch {
      return false;
    }
  });

  const hidden = !MASTERCLASS_BAR.on || !MASTERCLASS_SCHEDULE.on || closed || pathname.startsWith("/fashion/masterclass");
  // Null until mounted: the time renders after the bar, so the bar's height never changes (no layout shift).
  const state = useMasterclassSession(!hidden);

  if (hidden) return null;

  const close = () => {
    setClosed(true);
    try {
      localStorage.setItem(DISMISS_KEY, istDay(new Date()));
    } catch {
      /* private mode: it just comes back on the next page load */
    }
  };

  return (
    <div className="relative z-[51] bg-[#110F0E] text-[#FBFAF9]">
      <div className="container flex h-11 items-center gap-1 pr-1 md:pr-2">
        <Link
          to={MASTERCLASS_BAR.to}
          onClick={() => track("masterclass_bar_click")}
          className="group flex min-h-11 min-w-0 flex-1 items-center justify-center gap-x-2 text-[0.8125rem] leading-tight sm:gap-x-3 md:text-sm"
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inset-0 rounded-full bg-[#F04444] motion-safe:animate-ping motion-safe:[animation-duration:2s] max-md:hidden" />
            <span className="relative h-2 w-2 rounded-full bg-[#F04444]" />
          </span>
          <span className="truncate font-semibold">
            <span className="sm:hidden">Masterclass</span>
            <span className="hidden sm:inline">Fashion Brand Masterclass</span>
            <span className="hidden font-normal text-[#FBFAF9]/60 lg:inline"> · 3 hours in Tamil</span>
          </span>
          <span className="shrink-0 text-[#FBFAF9]/75" aria-live="off">
            {!state ? (
              <span className="invisible tabular-nums">starts in 00:00</span>
            ) : state.live ? (
              <>
                <span className="hidden md:inline">Session on now, join by {istClock(state.joinBy!)}</span>
                <span className="md:hidden">On now</span>
              </>
            ) : (
              <>
                <span className="hidden md:inline">Next session {istClock(state.at)}, starts in </span>
                <span className="md:hidden">in </span>
                <span className="font-semibold tabular-nums text-[#FBFAF9]">{countdown(state.msToStart)}</span>
              </>
            )}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-semibold underline decoration-[#FBFAF9]/40 underline-offset-4 group-hover:decoration-[#F04444]">
            <span className="hidden sm:inline">Book your slot ·</span> {MASTERCLASS_BAR.price}
            <ArrowRight size={14} className="text-[#F04444]" aria-hidden="true" />
          </span>
        </Link>
        <button
          type="button"
          onClick={close}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#FBFAF9]/55 transition-colors hover:text-[#FBFAF9]"
          aria-label="Close the masterclass announcement"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
