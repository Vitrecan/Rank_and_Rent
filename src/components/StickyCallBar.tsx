"use client";

import { siteConfig, getPhoneHref } from "@/config/site";
import { PhoneIcon } from "@/components/icons";

export function StickyCallBar() {
  const phoneHref = getPhoneHref();

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white px-16 pt-12 sticky-call-bar shadow-4">
      <a
        href={phoneHref}
        className="flex items-center justify-center gap-8 w-full rounded bg-amber-500 px-24 py-12 min-h-[48px] text-16 font-semibold text-grey-900 shadow-2 hover:bg-amber-400 active:bg-amber-600 no-underline"
      >
        <PhoneIcon />
        <span>Call {siteConfig.phone}</span>
      </a>
    </div>
  );
}
