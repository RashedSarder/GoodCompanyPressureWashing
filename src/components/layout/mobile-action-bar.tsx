import { Phone, ClipboardList } from "lucide-react";
import { QuoteLink } from "@/components/quote-link";
import { site } from "@/lib/site";

/** Always-visible call + quote bar on phones and small tablets. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-200 bg-white/95 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-18px_rgb(0_0_0/0.4)] backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-3">
        <a href={site.phone.href} className="btn btn-dark py-3.5" aria-label={`Call ${site.phone.display}`}>
          <Phone className="h-4.5 w-4.5" aria-hidden="true" />
          Call Now
        </a>
        <QuoteLink className="btn btn-primary py-3.5">
          <ClipboardList className="h-4.5 w-4.5" aria-hidden="true" />
          Free Quote
        </QuoteLink>
      </div>
    </div>
  );
}
