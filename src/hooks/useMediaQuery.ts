import { useEffect, useState } from "react";

/** Reactive media query match. Reads the real value on first render, so there is no flash. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia(query).matches : false,
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/** Phones and visitors who asked for less motion get the light version of animated sections (DESIGN.md 9). */
export function useLiteMotion(): boolean {
  return useMediaQuery("(max-width: 767px), (prefers-reduced-motion: reduce)");
}
