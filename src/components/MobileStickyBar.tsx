"use client";

import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/site-data";

export function MobileStickyBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-hairline bg-white shadow-sm md:hidden">
      <a
        href={BUSINESS_INFO.phoneHref}
        className="flex min-h-[52px] items-center justify-center gap-2 border-r border-hairline bg-white px-4 text-sm font-medium text-ink active:bg-linen"
      >
        <Phone className="h-4 w-4 text-deep-brass" aria-hidden="true" />
        <span>Call studio</span>
      </a>
      <a
        href={BUSINESS_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[52px] items-center justify-center gap-2 bg-brass px-4 text-sm font-medium text-ink active:bg-sandstone"
      >
        <MessageCircle className="h-4 w-4 text-ink" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
