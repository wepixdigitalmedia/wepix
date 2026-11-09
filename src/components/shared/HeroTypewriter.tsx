import { phrases, useTypewriter } from "@/hooks/useTypewriter";

const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const cursorBox = "inline-block w-[3px] h-[0.85em] ml-1 align-middle rounded-sm";

/**
 * The typing ending of the home headline ("The growth team for ..."). Lives in its own component so
 * only these spans re-render on each keystroke, not the whole home page.
 *
 * Layout never shifts (CLS 0): every phrase sits invisibly in the same grid cell, so the cell is
 * always as tall as the longest phrase at the current width, and the typed text fills it.
 * Reduced motion: the first phrase, still, no cursor.
 * Screen readers hear one plain sentence (srText), not every keystroke.
 */
export function HeroTypewriter({ className, srText }: { className?: string; srText?: string }) {
  const { displayText, showCursor } = useTypewriter(60, 35, 2000, !reduced);
  return (
    <span className={`grid ${className ?? ""}`}>
      {phrases.map((p) => (
        <span key={p} aria-hidden="true" className="invisible col-start-1 row-start-1">
          {p}
          <span className={cursorBox} />
        </span>
      ))}
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {reduced ? phrases[0] : displayText}
        {!reduced && (
          <span
            className={`${cursorBox} bg-current transition-opacity duration-100 ${showCursor ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </span>
      <span className="sr-only">{srText ?? phrases[0]}</span>
    </span>
  );
}
