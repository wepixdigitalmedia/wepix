import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { metaPageView } from "@/lib/metaPixel";

/** Sends a Meta Pixel PageView on every route change (the site is a single-page app). */
export function MetaPixelRoutes() {
  const { pathname } = useLocation();
  useEffect(() => {
    metaPageView(pathname);
  }, [pathname]);
  return null;
}
