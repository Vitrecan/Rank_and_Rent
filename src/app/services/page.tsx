import Link from "next/link";
import { siteConfig, getPhoneHref } from "@/config/site";
import { services } from "@/content/services";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { ArrowRightIcon, PhoneIcon } from "@/components/icons";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: `Plumbing Services Rouse Hill | ${siteConfig.name}`,
  description:
    "Burst pipe repair, 24/7 emergency plumbing, burst water main replacement and non-invasive leak detection across Rouse Hill and The Hills District.",
  path: "/services",
});

export default function ServicesHubPage() {
  const phoneHref = getPhoneHref();

  return (
    <>
      <Section tone="white">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services" },
            ]}
          />

          <div className="max-w-prose">
            <p className="eyebrow m-0 mb-8">Rouse Hill NSW 2155</p>
            <h1 className="mb-16">Burst pipe and leak repair services</h1>
            <p className="text-18 text-grey-700 m-0 mb-24">
              Every callout starts with isolating the water safely, locating the
              failed pipe and giving you a fixed written price before any tools
              come out.
            </p>
            <div className="flex flex-wrap items-center gap-16">
              <Button href={phoneHref} variant="primary">
                <PhoneIcon />
                <span>Call {siteConfig.phone}</span>
              </Button>
              <Button href="/contact" variant="secondary">
                Request a callback
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="grey">
        <Container>
          <div className="max-w-prose mb-32">
            <p className="eyebrow m-0 mb-8">How we help</p>
            <h2>Choose the service that matches your situation</h2>
          </div>

          <ul className="flex flex-col gap-24 list-none p-0 m-0">
            {services.map((service) => (
              <li key={service.slug} className="rounded bg-white p-24 md:p-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-32 items-start">
                  <div className="lg:col-span-4">
                    <h3 className="text-20 font-semibold text-grey-900 mb-8">
                      {service.title}
                    </h3>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-8 py-12 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
                    >
                      <span>View {service.title.toLowerCase()}</span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-16 text-grey-700 m-0">
                      {service.answerParagraph}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="blue">
        <Container>
          <div className="max-w-prose">
            <h2 className="text-white mb-16">
              Water escaping right now in Rouse Hill
            </h2>
            <p className="text-16 text-blue-100 m-0 mb-24">
              Turn off your street water meter clockwise first, then call us for
              immediate advice and a fixed upfront repair quote.
            </p>
            <div className="flex flex-wrap items-center gap-16">
              <Button href={phoneHref} variant="primary">
                <PhoneIcon />
                <span>Call {siteConfig.phone}</span>
              </Button>
              <Button href="/#callback" variant="on-dark">
                or request a callback
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
