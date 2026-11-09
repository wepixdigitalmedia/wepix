/**
 * Fashion Brand Masterclass session times, shared by the announcement bar and the masterclass page,
 * so both always show the same next session.
 *
 * The times are real: webinar.gg runs the on-demand masterclass as Just-in-Time sessions every 60 minutes,
 * on the hour (Asia/Calcutta), and people can join up to 10 minutes late (webinar.gg > Webinar Details >
 * Registration > Just-in-Time Sessions, checked 9 Nov 2026). If that schedule changes, change it here.
 * Set `on: false` to hide every timer and the bar.
 */
import { useEffect, useState } from "react";

export const MASTERCLASS_SCHEDULE = {
  on: true,
  /** Sessions start every this many minutes, on the hour in IST (India has no daylight saving). */
  everyMinutes: 60,
  /** webinar.gg lets people join this many minutes after a session starts. */
  lateJoinMinutes: 10,
} as const;

const IST_OFFSET_MIN = 330;

export type SessionState = { live: boolean; at: Date; joinBy: Date | null; msToStart: number };

export function istDay(now: Date) {
  return new Date(now.getTime() + IST_OFFSET_MIN * 60_000).toISOString().slice(0, 10);
}

/** Next session start, or the one running now if it is still inside the late-join window. */
export function sessionState(now: Date): SessionState {
  const every = MASTERCLASS_SCHEDULE.everyMinutes * 60_000;
  const istMs = now.getTime() + IST_OFFSET_MIN * 60_000;
  const lastStart = Math.floor(istMs / every) * every - IST_OFFSET_MIN * 60_000;
  const late = MASTERCLASS_SCHEDULE.lateJoinMinutes * 60_000;
  if (now.getTime() - lastStart < late) {
    return { live: true, at: new Date(lastStart), joinBy: new Date(lastStart + late), msToStart: 0 };
  }
  const next = lastStart + every;
  return { live: false, at: new Date(next), joinBy: null, msToStart: next - now.getTime() };
}

/** "3:00 PM" in IST. */
export const istClock = (d: Date) =>
  d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).toUpperCase();

/** "18:37", or "1:02:05" past an hour. */
export function countdown(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}

/*
 * One shared ticker for every timer on the page (the bar plus up to four on the masterclass page), so there
 * is a single 1-second interval, not one per timer. It starts once the browser is idle after first paint,
 * so it never competes with the page's own render.
 */
let current: SessionState | null = null;
const listeners = new Set<() => void>();
let intervalId: number | undefined;
let startHandle: number | undefined;

function tick() {
  current = sessionState(new Date());
  listeners.forEach((l) => l());
}

function startTicker() {
  if (intervalId !== undefined || startHandle !== undefined) return;
  const begin = () => {
    startHandle = undefined;
    if (!listeners.size) return;
    tick();
    intervalId = window.setInterval(tick, 1000);
  };
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  startHandle = w.requestIdleCallback ? w.requestIdleCallback(begin, { timeout: 1500 }) : window.setTimeout(begin, 200);
}

function stopTicker() {
  if (intervalId !== undefined) window.clearInterval(intervalId);
  intervalId = undefined;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  startTicker();
  return () => {
    listeners.delete(listener);
    if (!listeners.size) stopTicker();
  };
}

/**
 * The current session state, ticking once a second. Null until the ticker starts, so whatever renders it
 * reserves its space first and never shifts the layout.
 */
export function useMasterclassSession(enabled = true): SessionState | null {
  const [state, setState] = useState<SessionState | null>(() => (enabled ? current : null));
  useEffect(() => {
    if (!enabled || !MASTERCLASS_SCHEDULE.on) return;
    if (current) setState(current);
    return subscribe(() => setState(current));
  }, [enabled]);
  return state;
}
