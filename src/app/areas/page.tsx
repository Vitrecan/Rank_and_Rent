import Link from "next/link";
import { siteConfig, getPhoneHref } from "@/config/site";
import { locations } from "@/content/locations";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { ArrowRightIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: `Service Areas Hills District | ${siteConfig.name}`,
  description:
    "Burst pipe repair across Rouse Hill, Kellyville, Kellyville Ridge, Beaumont Hills, The Ponds, Stanhope Gardens and Box Hill. Open 24 hours, 7 days.",
  path: "/areas",
});

export default function AreasHubPage() {
  const phoneHref = getPhoneHref();

  return (
    <>
      <Section tone="white">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Areas" },
            ]}
          />

          <div className="max-w-prose">
            <p className="eyebrow m-0 mb-8">The Hills District and north-west Sydney</p>
            <h1 className="mb-16">Suburbs we service from Rouse Hill</h1>
            <p className="text-18 text-grey-700 m-0 mb-24">
              From our base in Rouse Hill NSW 2155, we attend burst pipes, split
              yard water mains and concealed slab leaks across neighbouring
              Hills District suburbs day and night.
            </p>
            <div className="flex flex-wrap items-center gap-16">
              <Button href={phoneHref} variant="primary">
                <PhoneIcon />
                <span>Call {siteConfig.phone}</span>
              </Button>
              <Button href="/services" variant="secondary">
                View all burst pipe services
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="grey">
        <Container>
          <div className="max-w-prose mb-32">
            <p className="eyebrow m-0 mb-8">Local guides</p>
            <h2>Choose your suburb</h2>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-24 list-none p-0 m-0">
            {locations.map((location) => (
              <li key={location.slug} className="rounded bg-white p-24">
                <h3 className="text-20 font-semibold text-grey-900 mb-8 inline-flex items-center gap-8">
                  <MapPinIcon className="text-blue-600" />
                  <span>
                    {location.name} {location.postcode}
                  </span>
                </h3>
                <p className="text-16 text-grey-700 m-0 mb-16">
                  {location.intro}
                </p>
                <Link
                  href={`/areas/${location.slug}`}
                  className="inline-flex items-center gap-8 py-12 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
                >
                  <span>Burst pipe repair in {location.name}</span>
                  <ArrowRightIcon />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="blue">
        <Container>
          <div className="max-w-prose">
            <h2 className="text-white mb-16">
              Just outside these suburb boundaries
            </h2>
            <p className="text-16 text-blue-100 m-0 mb-24">
              Call us with your street name and what you can see. We will let
              you know straight away if we can attend.
            </p>
            <Button href={phoneHref} variant="primary">
              <PhoneIcon />
              <span>Call {siteConfig.phone}</span>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
