import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * "Payments secured by Razorpay" with Razorpay's official wordmark as SVG (public/razorpay-logo*.svg,
 * from Wikimedia Commons). The white-text version is used on dark backgrounds and in dark mode.
 */
export function SecuredByRazorpay({ dark, className }: { dark?: boolean; className?: string }) {
  const logo = "h-[18px] w-auto";
  return (
    <div className={cn("flex items-center gap-2 text-sm", dark ? "text-[#FBFAF9]/70" : "text-muted-foreground", className)}>
      <Lock size={14} className="shrink-0" aria-hidden="true" />
      <span>Payments secured by</span>
      {dark ? (
        <img src="/razorpay-logo-white.svg" alt="Razorpay" width={85} height={18} loading="lazy" decoding="async" className={logo} />
      ) : (
        <>
          <img src="/razorpay-logo.svg" alt="Razorpay" width={85} height={18} loading="lazy" decoding="async" className={cn(logo, "dark:hidden")} />
          <img src="/razorpay-logo-white.svg" alt="" aria-hidden="true" width={85} height={18} loading="lazy" decoding="async" className={cn(logo, "hidden dark:block")} />
        </>
      )}
    </div>
  );
}
