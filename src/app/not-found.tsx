import Link from "next/link";
import { siteConfig, getPhoneHref } from "@/config/site";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { PhoneIcon } from "@/components/icons";

export default function NotFound() {
  const phoneHref = getPhoneHref();

  return (
    <Section tone="white">
      <Container>
        <div className="max-w-prose">
          <p className="eyebrow m-0 mb-8">Page not found</p>
          <h1 className="mb-16">That page is not here</h1>
          <p className="text-18 text-grey-700 m-0 mb-24">
            If you have a burst pipe or water leak in Rouse Hill, call us
            straight away on the number below or use the links to reach the
            right page.
          </p>

          <div className="mb-32">
            <Button href={phoneHref} variant="primary">
              <PhoneIcon />
              <span>Call {siteConfig.phone}</span>
            </Button>
          </div>

          <ul className="flex flex-wrap gap-24 list-none p-0 m-0">
            <li>
              <Link
                href="/"
                className="inline-flex items-center py-12 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
              >
                Home page
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="inline-flex items-center py-12 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
              >
                Burst pipe services
              </Link>
            </li>
            <li>
              <Link
                href="/areas"
                className="inline-flex items-center py-12 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
              >
                Service areas
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="inline-flex items-center py-12 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </Section>
  );
}
