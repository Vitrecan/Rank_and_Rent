import Link from "next/link";
import { siteConfig, getPhoneHref } from "@/config/site";
import { Container } from "@/components/Container";
import { PhoneIcon } from "@/components/icons";
import { MobileMenu } from "@/components/MobileMenu";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Areas", href: "/areas" },
  { label: "About Us", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const phoneHref = getPhoneHref();

  return (
    <header className="relative bg-white border-b border-grey-200">
      <Container>
        <div className="flex items-center justify-between gap-16 py-12">
          <Link
            href="/"
            className="inline-flex items-center min-h-[48px] text-18 md:text-20 font-bold text-grey-900 hover:text-blue-700 no-underline shrink-0"
          >
            {siteConfig.name}
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-24">
            <ul className="flex items-center gap-24 list-none p-0 m-0">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center min-h-[48px] text-16 font-semibold text-grey-700 hover:text-blue-600 no-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-8">
            <a
              href={phoneHref}
              aria-label={`Call ${siteConfig.phone}`}
              className="inline-flex items-center gap-8 rounded bg-amber-500 px-12 md:px-16 py-12 min-h-[48px] text-14 md:text-16 font-semibold text-grey-900 shadow-1 hover:bg-amber-400 active:bg-amber-600 no-underline whitespace-nowrap"
            >
              <PhoneIcon />
              <span>{siteConfig.phone}</span>
            </a>

            <MobileMenu
              links={navLinks}
              phone={siteConfig.phone}
              phoneHref={phoneHref}
            />
          </div>
        </div>
      </Container>
    </header>
  );
}
