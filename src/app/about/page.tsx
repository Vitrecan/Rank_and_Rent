import Link from "next/link";
import { siteConfig, getPhoneHref } from "@/config/site";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { CallbackForm } from "@/components/CallbackForm";
import { PhoneIcon } from "@/components/icons";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: `About Us | ${siteConfig.name}`,
  description: `Learn how ${siteConfig.name} handles burst pipe repairs and emergency plumbing across ${siteConfig.suburb} and The Hills District.`,
  path: "/about",
});

const values = [
  {
    title: "Upfront pricing before we start",
    description:
      "We inspect the leak in person, explain what needs replacing, and give you a clear price to approve before any tools come out.",
  },
  {
    title: "Direct phone guidance",
    description:
      "When water is pouring into your home, you speak to someone who can walk you through shutting off your meter and hot water unit straight away.",
  },
  {
    title: "Neat, pressure-tested repairs",
    description:
      "We use quality copper and PEX fittings, secure pipework properly, and test the line at mains pressure before packing up.",
  },
  {
    title: "Local Hills District focus",
    description:
      "Based around Rouse Hill, we know the local housing estates, pipework layouts, and water pressure conditions across north-west Sydney.",
  },
];

export default function AboutPage() {
  const phoneHref = getPhoneHref();

  return (
    <>
      <Section tone="blue">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 items-center mt-16">
            <div className="lg:col-span-7">
              <p className="text-12 font-bold uppercase tracking-[0.06em] text-amber-400 m-0 mb-12">
                Local Hills District Tradies
              </p>
              <h1 className="text-white mb-16">About {siteConfig.name}</h1>
              <p className="text-18 text-blue-100 m-0 mb-24">
                Straightforward burst pipe and emergency plumbing repairs across{" "}
                {siteConfig.suburb} and surrounding suburbs, available{" "}
                {siteConfig.hours}.
              </p>
              <div className="flex flex-wrap items-center gap-16">
                <Button href={phoneHref} variant="primary">
                  <PhoneIcon />
                  <span>Call {siteConfig.phone}</span>
                </Button>
                <Button href="/contact" variant="on-dark">
                  Get a Quote
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src="/images/tradie-van.jpg"
                alt="Local plumbing service van parked in a Hills District driveway"
                className="w-full h-[260px] object-cover rounded border-2 border-blue-700 shadow-3"
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 lg:gap-48 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-grey-900 mb-16">How we work</h2>
              <p className="text-16 text-grey-700 m-0 mb-16">
                A burst pipe is stressful enough without vague arrival windows or
                surprise charges. Our focus is simple: answer the phone, help
                you stop the water damage, and fix the failed pipe properly.
              </p>
              <p className="text-16 text-grey-700 m-0 mb-24">
                Whether it is a split copper line under the kitchen sink, a
                leaking hot water relief valve, or a main supply pipe under the
                front lawn, we explain what failed and what it takes to put it
                right.
              </p>
              <img
                src="/images/hero-plumber.jpg"
                alt="Plumber inspecting copper water pipes under a kitchen sink"
                className="w-full h-[260px] object-cover rounded border border-grey-200 shadow-1"
              />
            </div>

            <div className="lg:col-span-6">
              <h2 className="text-grey-900 mb-16">What you can expect</h2>
              <div className="grid grid-cols-1 gap-16">
                {values.map((item) => (
                  <div
                    key={item.title}
                    className="rounded bg-grey-50 border border-grey-200 border-l-4 border-l-amber-500 p-24"
                  >
                    <h3 className="text-18 font-bold text-grey-900 mb-8">
                      {item.title}
                    </h3>
                    <p className="text-14 text-grey-700 m-0">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="grey">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-grey-900 mb-16">Need a hand today?</h2>
              <p className="text-16 text-grey-700 m-0 mb-16">
                Call us directly for urgent shut-off advice, or send through
                your details for a quote.
              </p>
              <p className="text-14 text-grey-600 m-0">
                Serving {siteConfig.suburb} {siteConfig.state}{" "}
                {siteConfig.postcode} and nearby Hills District suburbs.{" "}
                <Link
                  href="/areas"
                  className="font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
                >
                  View service areas
                </Link>
              </p>
            </div>
            <div className="lg:col-span-6">
              <CallbackForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
