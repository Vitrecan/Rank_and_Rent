import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { siteConfig, getPhoneHref } from "@/config/site";
import { locations, getLocationBySlug } from "@/content/locations";
import { getServiceBySlug } from "@/content/services";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { MapPinIcon, PhoneIcon } from "@/components/icons";
import { buildPageMetadata } from "@/lib/seo";

interface AreaPageProps {
  params: Promise<{ slug: string }>;
}

const SERVICE_TOKEN_PATTERN = /(\{(?:emergency|repair|waterMain|leakDetection)\})/g;

const serviceLinkMap: Record<string, { slug: string; fallback: string }> = {
  "{emergency}": {
    slug: "emergency-burst-pipe-plumber",
    fallback: "emergency burst pipe plumber",
  },
  "{repair}": {
    slug: "burst-pipe-repair",
    fallback: "burst pipe repair",
  },
  "{waterMain}": {
    slug: "burst-water-main-repair",
    fallback: "burst water main repair",
  },
  "{leakDetection}": {
    slug: "leak-detection",
    fallback: "leak detection",
  },
};

function renderAreaServiceParagraph(text: string): ReactNode[] {
  return text.split(SERVICE_TOKEN_PATTERN).map((part, index) => {
    const entry = serviceLinkMap[part];
    if (!entry) {
      return part;
    }
    const service = getServiceBySlug(entry.slug);
    const label = (service?.title ?? entry.fallback).toLowerCase();
    return (
      <Link
        key={`${entry.slug}-${index}`}
        href={`/services/${entry.slug}`}
        className="font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
      >
        {label}
      </Link>
    );
  });
}

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({
  params,
}: AreaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) {
    return {};
  }

  return buildPageMetadata({
    title: `${location.metaTitlePart} | ${siteConfig.name}`,
    description: location.metaDescription,
    path: `/areas/${location.slug}`,
  });
}

export default async function AreaDetailPage({ params }: AreaPageProps) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) {
    notFound();
  }

  const phoneHref = getPhoneHref();
  const nearby = location.nearbySlugs
    .map((s) => getLocationBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <Section tone="white">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Areas", href: "/areas" },
              { label: location.name },
            ]}
          />

          <div className="max-w-prose">
            <p className="eyebrow m-0 mb-8">
              {location.name} {siteConfig.state} {location.postcode}
            </p>
            <h1 className="mb-16">Burst pipe repair in {location.name}</h1>
            <p className="text-18 text-grey-700 m-0 mb-24">{location.intro}</p>
            <div className="flex flex-wrap items-center gap-16">
              <Button href={phoneHref} variant="primary">
                <PhoneIcon />
                <span>Call {siteConfig.phone}</span>
              </Button>
              <Button href="/#callback" variant="secondary">
                or request a callback
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="grey">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 lg:gap-48 items-start">
            <div className="lg:col-span-4">
              <p className="eyebrow m-0 mb-8">Local pipework</p>
              <h2>{location.causesHeading}</h2>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-16">
              {location.causesParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-16 text-grey-700 m-0">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="max-w-prose">
            <p className="eyebrow m-0 mb-8">How we help</p>
            <h2 className="mb-16">{location.whatWeDoHeading}</h2>
            <div className="flex flex-col gap-16">
              {location.whatWeDoParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-16 text-grey-700 m-0">
                  {renderAreaServiceParagraph(paragraph)}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="grey">
        <Container>
          <div className="max-w-prose mb-24">
            <p className="eyebrow m-0 mb-8">Local answers</p>
            <h2>Questions from {location.name} homeowners</h2>
          </div>

          <div className="flex flex-col gap-12 max-w-prose">
            {location.faqs.map((faq) => (
              <details key={faq.question} className="rounded bg-white px-24 py-8">
                <summary className="cursor-pointer py-12 min-h-[48px] text-18 font-semibold text-grey-900">
                  {faq.question}
                </summary>
                <p className="text-16 text-grey-700 m-0 pb-12">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="max-w-prose mb-16">
            <p className="eyebrow m-0 mb-8">Neighbouring suburbs</p>
            <h2 className="mb-12">Nearby suburbs we service</h2>
          </div>
          <ul className="flex flex-wrap gap-x-32 gap-y-8 list-none p-0 m-0">
            <li>
              <Link
                href="/"
                className="inline-flex items-center gap-8 py-12 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
              >
                <MapPinIcon />
                <span>{siteConfig.suburb}</span>
              </Link>
            </li>
            {nearby.map((loc) => (
              <li key={loc.slug}>
                <Link
                  href={`/areas/${loc.slug}`}
                  className="inline-flex items-center gap-8 py-12 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
                >
                  <MapPinIcon />
                  <span>{loc.name}</span>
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
              Burst pipe in {location.name} right now
            </h2>
            <p className="text-16 text-blue-100 m-0 mb-24">
              Turn off the main water tap at the street meter first, then phone
              us for direct advice and an upfront fixed quote.
            </p>
            <div className="flex flex-wrap items-center gap-16">
              <Button href={phoneHref} variant="primary">
                <PhoneIcon />
                <span>Call {siteConfig.phone}</span>
              </Button>
              <Button href="/contact" variant="on-dark">
                or request a callback
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
