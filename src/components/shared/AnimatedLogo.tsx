import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const categories = [
  "Fashion",
  "Sourcing",
  "Business",
  "Academy",
  "Ai",
  "Media",
  "Garment Tech",
  "Digital Media",
];

/**
 * "WePix." with a rotating word. Pure CSS animation (no motion library), so the
 * navbar costs almost nothing to load on phones. Stops rotating for reduced motion.
 */
export function AnimatedLogo() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % categories.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <Link
      to="/"
      className="flex items-center min-h-11 font-display text-xl tracking-tight text-foreground"
    >
      {/* Red full stop: the header accent (Abdul, 9 Nov 2026; DESIGN.md 17.3). */}
      <span className="font-bold">
        WePix<span className="text-brand">.</span>
      </span>
      <span className="relative inline-flex overflow-hidden h-[1.5em] items-center ml-0.5 md:ml-1" aria-hidden="true">
        <span
          key={categories[index]}
          className="inline-block text-primary whitespace-nowrap font-medium tracking-tight animate-in fade-in slide-in-from-bottom-full duration-300 ease-out motion-reduce:animate-none"
        >
          {categories[index]}
        </span>
      </span>
    </Link>
  );
}
