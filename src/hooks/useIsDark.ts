import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

/**
 * True when the resolved theme is dark. Returns false until mounted so the
 * first paint matches the default (light) theme and avoids a hydration flash.
 */
export function useIsDark(): boolean {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && resolvedTheme === "dark";
}
