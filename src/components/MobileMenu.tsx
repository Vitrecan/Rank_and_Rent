"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface NavLink {
  label: string;
  href: string;
}

interface MobileMenuProps {
  links: NavLink[];
  phone: string;
  phoneHref: string;
}

export function MobileMenu({ links, phone, phoneHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center justify-center rounded bg-grey-100 px-16 py-12 min-h-[48px] text-14 font-semibold text-grey-900 hover:bg-grey-200"
      >
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <div
          id="mobile-nav-panel"
          className="absolute inset-x-0 top-full z-50 bg-white px-16 py-24 shadow-3"
        >
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col gap-8 list-none p-0 m-0">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center min-h-[48px] rounded px-12 text-16 font-semibold text-grey-900 hover:bg-grey-50"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-16 pt-16 bg-grey-50 rounded p-16">
            <p className="text-14 text-grey-600 m-0 mb-8">
              Speak directly with a local plumber
            </p>
            <a
              href={phoneHref}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center w-full rounded bg-amber-500 px-16 py-12 min-h-[48px] text-16 font-semibold text-grey-900 shadow-2 hover:bg-amber-400 no-underline"
            >
              Call {phone}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
