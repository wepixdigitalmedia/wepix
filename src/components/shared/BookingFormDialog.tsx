import { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { track } from "@/lib/track";

interface BookingFormDialogProps {
  children?: React.ReactNode;
  triggerLabel?: string;
  triggerVariant?: "default" | "outline" | "ghost";
  triggerSize?: "default" | "sm" | "lg";
  triggerClassName?: string;
  showArrow?: boolean;
}

function getPageVariable(pathname: string): string {
  const map: Record<string, string> = {
    "/": "Home",
    "/fashion": "Fashion",
    "/fashion/kickstarter": "Kickstarter",
    "/fashion/wepixstudio": "WePixStudio",
    "/ai-studio": "AIStudio",
    "/fashion/scale": "Scale",
    "/fashion/shopify": "Shopify",
    "/fashion/case-studies": "CaseStudies",
    "/fashion/book": "BookACall",
    "/academy": "Academy",
    "/academy/meta-ads-course": "MetaAdsCourse",
    "/academy/ai-marketing": "AIMarketingCourse",
    "/academy/ai-design": "AIDesignCourse",
    "/academy/ai-video-editing": "AIVideoEditingCourse",
    "/academy/ai-development": "AIDevelopmentCourse",
    "/academy/apply": "AcademyApply",
    "/academy/webinar": "Webinar",
    "/fashion/masterclass": "Masterclass",
    "/academy/community": "Community",
    "/business": "Business",
    "/business/ai-agents": "AIAgents",
    "/business/contact": "BusinessContact",
    "/contact": "Contact",
    "/about": "About",
    "/people": "People",
    "/handbook": "Handbook",
    "/manifesto": "Manifesto",
    "/digital-store": "DigitalStore",
    "/academy/digital-store": "DigitalStore",
    "/blogs": "Blogs",
    "/blog": "Blog",
  };
  if (pathname.startsWith("/blog/")) return "Blog";
  return map[pathname] || "General";
}

export function BookingFormDialog({
  children,
  triggerLabel = "Book a Call",
  triggerVariant = "default",
  triggerSize = "lg",
  triggerClassName,
  showArrow = false,
}: BookingFormDialogProps) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const pageVariable = getPageVariable(location.pathname);

  const formUrl = `https://portal.wepix.in/widget/form/I0lRd1J16ltjA2QXGlJ8?PageVariable=${encodeURIComponent(pageVariable)}`;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {children ? (
        <span
          onClick={() => {
            setOpen(true);
            track("book_call_open");
          }}
          className="cursor-pointer"
        >
          {children}
        </span>
      ) : (
        <Button
          size={triggerSize}
          variant={triggerVariant}
          className={cn(
            "rounded-lg font-medium shadow-[inset_0_0_12px_rgba(255,255,255,0.25)] dark:shadow-[inset_0_0_12px_rgba(0,0,0,0.25)]",
            showArrow && "gap-2",
            triggerClassName
          )}
          onClick={() => {
            setOpen(true);
            track("book_call_open");
          }}
        >
          {triggerLabel} {showArrow && <ArrowRight size={16} />}
        </Button>
      )}
      <DialogContent className="sm:max-w-lg max-sm:h-[100dvh] max-sm:rounded-none max-sm:border-0 sm:max-h-[90vh] p-0 pb-[env(safe-area-inset-bottom)] overflow-y-auto overscroll-contain">
        <DialogTitle className="sr-only">Book a Call</DialogTitle>
        <iframe
          src={formUrl}
          className="w-full border-none rounded-lg"
          style={{ height: "659px", minHeight: "500px" }}
          title="WePix Booking Form"
        />
      </DialogContent>
    </Dialog>
  );
}
