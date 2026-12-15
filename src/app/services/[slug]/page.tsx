import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig, getPhoneHref } from "@/config/site";
import { services, getServiceBySlug } from "@/content/services";
import { getLocationBySlug } from "@/content/locations";
import { Container } from "@/components/Container";
import { Section, type SectionTone } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { CheckIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return {};
  }

  return buildPageMetadata({
    title: `${service.metaTitlePart} | ${siteConfig.name}`,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const phoneHref = getPhoneHref();
  const relatedServices = service.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const alsoServicing = service.alsoServicingSlugs
    .map((s) => getLocationBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const hasSpecialSection = Boolean(
    service.immediateSteps || service.responsibilityNote
  );
  const nextTone = (index: number): SectionTone =>
    (index + (hasSpecialSection ? 1 : 0)) % 2 === 0 ? "grey" : "white";

  return (
    <>
      <JsonLd data={buildServiceJsonLd(service)} />

      <Section tone="white">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />

          <div className="max-w-prose">
            <p className="eyebrow m-0 mb-8">Rouse Hill NSW 2155</p>
            <h1 className="mb-16">{service.h1}</h1>
            <p className="text-18 text-grey-700 m-0 mb-24">
              {service.answerParagraph}
            </p>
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

      {service.immediateSteps && (
        <Section tone="grey">
          <Container>
            <div className="max-w-prose mb-24">
              <p className="eyebrow m-0 mb-8">First response</p>
              <h2>Do this right now</h2>
            </div>
            <ol className="flex flex-col gap-24 list-none p-0 m-0 max-w-prose">
              {service.immediateSteps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-16">
                  <span
                    aria-hidden="true"
                    className="text-24 font-bold text-blue-600 leading-none shrink-0 mt-4"
                  >
                    {index + 1}.
                  </span>
                  <div>
                    <h3 className="text-18 font-semibold text-grey-900 mb-4">
                      {step.title}
                    </h3>
                    <p className="text-16 text-grey-700 m-0">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </Section>
      )}

      {service.responsibilityNote && (
        <Section tone="grey">
          <Container>
            <div className="rounded bg-white p-24 md:p-32 max-w-prose">
              <p className="eyebrow m-0 mb-8">Pipe ownership</p>
              <h2 className="mb-16">{service.responsibilityNote.heading}</h2>
              <div className="flex flex-col gap-12">
                {service.responsibilityNote.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-16 text-grey-700 m-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      )}

      <Section tone={nextTone(0)}>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 lg:gap-48 items-start">
            <div className="lg:col-span-4">
              <p className="eyebrow m-0 mb-8">Warning signs</p>
              <h2>Signs you need this</h2>
            </div>
            <div className="lg:col-span-8">
              <ul className="flex flex-col gap-12 list-none p-0 m-0">
                {service.signs.map((sign) => (
                  <li key={sign} className="flex items-start gap-12">
                    <span className="text-blue-600 shrink-0 mt-4">
                      <CheckIcon />
                    </span>
                    <span className="text-16 text-grey-700">{sign}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone={nextTone(1)}>
        <Container>
          <div className="max-w-prose mb-32">
            <p className="eyebrow m-0 mb-8">Step by step</p>
            <h2>What happens on the day</h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-32 list-none p-0 m-0">
            {service.process.map((step, index) => (
              <li key={step.title} className="flex items-start gap-16">
                <span
                  aria-hidden="true"
                  className="text-30 font-bold text-blue-300 leading-none shrink-0"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-18 font-semibold text-grey-900 mb-8">
                    {step.title}
                  </h3>
                  <p className="text-16 text-grey-700 m-0">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone={nextTone(2)}>
        <Container>
          <div className="max-w-prose">
            <p className="eyebrow m-0 mb-8">Pricing factors</p>
            <h2 className="mb-16">What affects the cost</h2>
            <div className="flex flex-col gap-16">
              {service.costFactors.map((paragraph) => (
                <p key={paragraph} className="text-16 text-grey-700 m-0">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone={nextTone(3)}>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 lg:gap-48 items-start">
            <div className="lg:col-span-4">
              <p className="eyebrow m-0 mb-8">Questions</p>
              <h2 className="mb-16">Common {service.title.toLowerCase()} questions</h2>
              {relatedServices.length === 2 && (
                <p className="text-16 text-grey-700 m-0">
                  {service.relatedServiceIntro}{" "}
                  <Link
                    href={`/services/${relatedServices[0].slug}`}
                    className="font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
                  >
                    {relatedServices[0].title.toLowerCase()}
                  </Link>{" "}
                  or{" "}
                  <Link
                    href={`/services/${relatedServices[1].slug}`}
                    className="font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
                  >
                    {relatedServices[1].title.toLowerCase()}
                  </Link>
                  .
                </p>
              )}
            </div>

            <div className="lg:col-span-8 flex flex-col gap-12">
              {service.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className={`rounded px-24 py-8 ${
                    nextTone(3) === "grey" ? "bg-white" : "bg-grey-50"
                  }`}
                >
                  <summary className="cursor-pointer py-12 min-h-[48px] text-18 font-semibold text-grey-900">
                    {faq.question}
                  </summary>
                  <p className="text-16 text-grey-700 m-0 pb-12">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone={nextTone(4)}>
        <Container>
          <div className="max-w-prose mb-24">
            <p className="eyebrow m-0 mb-8">Local coverage</p>
            <h2 className="mb-12">Also servicing nearby suburbs</h2>
            <p className="text-16 text-grey-700 m-0">
              Along with Rouse Hill, we provide {service.title.toLowerCase()}{" "}
              across nearby Hills District streets.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-32 gap-y-8 list-none p-0 m-0">
            {alsoServicing.map((loc) => (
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
              Need {service.title.toLowerCase()} in Rouse Hill
            </h2>
            <p className="text-16 text-blue-100 m-0 mb-24">
              Call our direct line for immediate shut-off advice and a clear
              upfront repair quote before any work begins.
            </p>
            <div className="flex flex-wrap items-center gap-16">
              <Button href={phoneHref} variant="primary">
                <PhoneIcon />
                <span>Call {siteConfig.phone}</span>
              </Button>
              <Button href="/contact" variant="on-dark">
                or go to contact page
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
