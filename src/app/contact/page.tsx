import Link from "next/link";
import { siteConfig, getPhoneHref } from "@/config/site";
import { locations } from "@/content/locations";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { CallbackForm } from "@/components/CallbackForm";
import { JsonLd } from "@/components/JsonLd";
import { MapPinIcon, PhoneIcon } from "@/components/icons";
import { buildPageMetadata, buildPlumberJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: `Contact Burst Pipe Plumber | ${siteConfig.name}`,
  description:
    "Call directly or request a callback for burst pipe repair in Rouse Hill NSW 2155 and nearby Hills District suburbs. Open 24 hours, 7 days a week.",
  path: "/contact",
});

export default function ContactPage() {
  const phoneHref = getPhoneHref();

  return (
    <>
      <JsonLd data={buildPlumberJsonLd()} />

      <Section tone="white">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Contact" },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 lg:gap-48 items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow m-0 mb-8">Rouse Hill and Hills District</p>
              <h1 className="mb-16">
                Contact a burst pipe plumber in Rouse Hill
              </h1>
              <p className="text-16 text-grey-700 m-0 mb-24">
                If water is running through your home or yard, calling is the
                fastest way to reach a licensed plumber and get shut-off steps
                immediately.
              </p>

              <div className="mb-24">
                <Button href={phoneHref} variant="primary">
                  <PhoneIcon />
                  <span>Call {siteConfig.phone}</span>
                </Button>
              </div>

              <div className="flex flex-col gap-8 text-16 text-grey-700">
                {siteConfig.hours && (
                  <p className="m-0">Open {siteConfig.hours}</p>
                )}
                <p className="m-0">
                  Based in {siteConfig.suburb} {siteConfig.state}{" "}
                  {siteConfig.postcode}
                </p>
                {siteConfig.email && (
                  <p className="m-0">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-blue-600 hover:text-blue-700 underline underline-offset-4"
                    >
                      {siteConfig.email}
                    </a>
                  </p>
                )}
                {siteConfig.licenceNumber && (
                  <p className="m-0">
                    NSW plumber licence {siteConfig.licenceNumber}
                  </p>
                )}
                {siteConfig.abn && <p className="m-0">ABN {siteConfig.abn}</p>}
              </div>
            </div>

            <div className="lg:col-span-7">
              <CallbackForm />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="grey">
        <Container>
          <div className="max-w-prose mb-24">
            <p className="eyebrow m-0 mb-8">Where we travel</p>
            <h2 className="mb-12">Suburbs covered from Rouse Hill</h2>
            <p className="text-16 text-grey-700 m-0">
              We attend emergency bursts, underground main splits and hidden
              leaks across these local suburbs.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-32 gap-y-8 list-none p-0 m-0">
            <li>
              <Link
                href="/services"
                className="inline-flex items-center gap-8 py-12 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
              >
                <MapPinIcon />
                <span>{siteConfig.suburb}</span>
              </Link>
            </li>
            {locations.map((location) => (
              <li key={location.slug}>
                <Link
                  href={`/areas/${location.slug}`}
                  className="inline-flex items-center gap-8 py-12 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
                >
                  <MapPinIcon />
                  <span>{location.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
