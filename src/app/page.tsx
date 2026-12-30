import Link from "next/link";
import { siteConfig, getPhoneHref } from "@/config/site";
import { services } from "@/content/services";
import { locations } from "@/content/locations";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { CallbackForm } from "@/components/CallbackForm";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRightIcon, ClockIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { buildPageMetadata, buildPlumberJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: `Burst Pipe Repair Rouse Hill | ${siteConfig.name}`,
  description:
    "Burst pipe repair in Rouse Hill NSW 2155 and surrounding suburbs. Open 24 hours, 7 days. Call now for shut-off help or request a callback.",
  path: "/",
});

const callSteps = [
  {
    title: "Call for immediate shut-off help",
    description:
      "Tell us where the water is coming from and we will talk you through turning off your main meter tap and hot water unit.",
  },
  {
    title: "Confirm your address and attendance",
    description:
      "We take your street details in Rouse Hill or nearby suburbs and let you know when we can attend.",
  },
  {
    title: "Inspect the pipe and approve the quote",
    description:
      "On site, we locate the split section, explain the cause and give you an upfront price before starting repairs.",
  },
  {
    title: "Repair and pressure test",
    description:
      "We replace the damaged section, test the line at mains pressure and confirm there are no further leaks.",
  },
];

const homeFaqs = [
  {
    question: "What should I do first when a pipe bursts?",
    answer:
      "Turn off your main water tap at the street meter immediately by turning the handle clockwise until it stops. Next, turn off the cold inlet tap and power or gas supply to your hot water system. If water is near lights or wall sockets and the switchboard is dry, turn off those circuits, take clear photos for your records and call us.",
  },
  {
    question: "Can a burst pipe wait until morning?",
    answer:
      "Only if you have shut the water off completely at the street meter or a local mini-stop tap and confirmed the flow has stopped. If water is still trickling, dripping near ceiling wiring or soaking timber floors and cabinetry, waiting overnight usually causes far more structural damage than the pipe repair itself.",
  },
  {
    question: "Who pays for a burst pipe in a rental property?",
    answer: (
      <>
        In NSW, a burst water service is classed as an urgent repair under
        residential tenancy rules. Turn the water off at the meter first to stop
        further damage, then contact your landlord or property manager straight
        away using their emergency number. You can check the official{" "}
        <a
          href="https://www.fairtrading.nsw.gov.au/housing-and-property/renting/during-a-tenancy/repairs-maintenance-and-damage"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
        >
          NSW Fair Trading urgent repairs guide
        </a>{" "}
        for rules on approval and reimbursement.
      </>
    ),
  },
  {
    question: "Does home insurance usually cover a burst pipe?",
    answer:
      "Many Australian home and contents policies cover sudden water damage caused by a burst pipe, while excluding the cost of repairing the worn pipe itself or damage from a slow, long-term leak. Every insurer sets different terms and excess rules, so check your policy wording and take photos of the escape before you mop up.",
  },
  {
    question: "How do I know if it is a burst pipe or a slow leak?",
    answer:
      "A burst pipe usually shows up fast with hissing inside a wall, dropping tap pressure, wet carpet or water pooling on the floor. A slow concealed leak often shows no visible spray at first, showing instead as a higher water bill, warm floor tiles, damp skirting boards or a meter dial that keeps turning when every tap is off.",
  },
  {
    question: "Do you service my suburb around Rouse Hill?",
    answer:
      "Yes. We work across Rouse Hill and nearby Hills District and north-west Sydney suburbs, including Kellyville, Kellyville Ridge, Beaumont Hills, The Ponds, Stanhope Gardens and Box Hill. If you live just outside those boundaries, call us with your street name and we will let you know straight away if we cover it.",
  },
  {
    question: "How is the repair price worked out?",
    answer:
      "We price burst pipe repairs after inspecting the failed line in person rather than guessing over the phone. The quote reflects where the pipe sits, how much access work is needed, the pipe material, whether underground tracing is required and the time of day. You see and approve the fixed price before any repair work starts.",
  },
];

export default function HomePage() {
  const phoneHref = getPhoneHref();
  const showReviews =
    siteConfig.showReviews && siteConfig.reviews.length > 0;

  return (
    <>
      <JsonLd data={buildPlumberJsonLd()} />

      <Section tone="blue">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 lg:gap-48 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-8 mb-16">
                <span className="rounded bg-amber-500 px-12 py-4 text-12 font-bold uppercase tracking-[0.06em] text-grey-900">
                  24/7 Emergency Plumber
                </span>
                <span className="rounded bg-blue-800 border border-blue-700 px-12 py-4 text-12 font-semibold uppercase tracking-[0.06em] text-blue-100">
                  Rouse Hill &amp; Hills District
                </span>
              </div>
              <h1 className="text-white mb-24">
                Burst pipe repair in Rouse Hill, day or night
              </h1>
              <p className="text-18 text-blue-100 m-0 mb-16">
                Water escaping inside a wall, ceiling or front yard can quickly
                damage plasterboard, flooring and cabinetry.
              </p>
              <p className="text-16 text-blue-100 m-0 mb-24">
                Call our Rouse Hill line for step-by-step shut-off guidance and
                an upfront repair quote before work starts.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-12 list-none p-0 m-0 mb-32 text-14 font-semibold text-white">
                <li className="flex items-center gap-8">
                  <span className="text-amber-400" aria-hidden="true">✓</span>
                  <span>Upfront quote before work starts</span>
                </li>
                <li className="flex items-center gap-8">
                  <span className="text-amber-400" aria-hidden="true">✓</span>
                  <span>Licensed &amp; insured NSW tradies</span>
                </li>
                <li className="flex items-center gap-8">
                  <span className="text-amber-400" aria-hidden="true">✓</span>
                  <span>Fast local Hills District response</span>
                </li>
                <li className="flex items-center gap-8">
                  <span className="text-amber-400" aria-hidden="true">✓</span>
                  <span>Clean, pressure-tested repairs</span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center gap-16">
                <Button href={phoneHref} variant="primary">
                  <PhoneIcon />
                  <span>Call {siteConfig.phone}</span>
                </Button>
                <Button href="#services" variant="on-dark">
                  Explore Services
                </Button>
              </div>
              {siteConfig.hours && (
                <p className="inline-flex items-center gap-8 text-14 text-blue-100 m-0 mt-24">
                  <ClockIcon />
                  <span>Open {siteConfig.hours}</span>
                </p>
              )}
            </div>

            <div className="lg:col-span-5" id="callback">
              <CallbackForm />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="grey">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-16 mb-32">
            <div>
              <p className="text-12 font-bold uppercase tracking-[0.06em] text-blue-600 m-0 mb-8">
                On the Tools
              </p>
              <h2 className="text-grey-900 m-0">
                Real local workmanship across the Hills District
              </h2>
            </div>
            <Link
              href="/about"
              className="text-14 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4 shrink-0"
            >
              About our team →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
            <figure className="m-0 rounded overflow-hidden bg-white border border-grey-200 shadow-1">
              <img
                src="/images/hero-plumber.jpg"
                alt="Licensed plumber inspecting copper water pipes under a kitchen sink"
                className="w-full h-[220px] object-cover block"
              />
              <figcaption className="p-16 text-14 font-semibold text-grey-800">
                Under-sink &amp; internal leak diagnostics
              </figcaption>
            </figure>
            <figure className="m-0 rounded overflow-hidden bg-white border border-grey-200 shadow-1">
              <img
                src="/images/pipe-repair.jpg"
                alt="Freshly installed copper and PEX water pipes neatly mounted along a brick wall"
                className="w-full h-[220px] object-cover block"
              />
              <figcaption className="p-16 text-14 font-semibold text-grey-800">
                Neat copper &amp; PEX pipe replacements
              </figcaption>
            </figure>
            <figure className="m-0 rounded overflow-hidden bg-white border border-grey-200 shadow-1">
              <img
                src="/images/tradie-van.jpg"
                alt="Local plumbing service van parked in a Hills District driveway"
                className="w-full h-[220px] object-cover block"
              />
              <figcaption className="p-16 text-14 font-semibold text-grey-800">
                Stocked vans ready for local callouts
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 lg:gap-48 items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow m-0 mb-8">What we fix</p>
              <h2 className="mb-16">Burst pipe services in Rouse Hill</h2>
              <p className="text-16 text-grey-700 m-0 mb-16">
                Every split pipe behaves differently depending on whether it sits
                inside a two-storey stud wall, under a concrete slab or along a
                front garden main.
              </p>
              <p className="text-16 text-grey-700 m-0 mb-24">
                We focus solely on tracing, isolating and permanently repairing
                burst and leaking water lines across Rouse Hill and surrounding
                estates.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-8 py-12 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
              >
                <span>Compare all four services</span>
                <ArrowRightIcon />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <ul className="flex flex-col gap-24 list-none p-0 m-0">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group flex items-start justify-between gap-16 rounded bg-grey-50 hover:bg-grey-100 p-24 no-underline"
                    >
                      <div>
                        <span className="block text-20 font-semibold text-grey-900 group-hover:text-blue-700 mb-4">
                          {service.title}
                        </span>
                        <span className="block text-16 text-grey-600">
                          {service.shortDescription}
                        </span>
                      </div>
                      <span className="text-blue-600 shrink-0 mt-4">
                        <ArrowRightIcon />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="grey">
        <Container>
          <div className="max-w-prose">
            <p className="eyebrow m-0 mb-8">Our process</p>
            <h2 className="mb-32">What happens when you call</h2>
          </div>

          <ol className="flex flex-col gap-32 list-none p-0 m-0 max-w-prose">
            {callSteps.map((step, index) => (
              <li key={step.title} className="flex items-start gap-24">
                <span
                  aria-hidden="true"
                  className="text-36 md:text-48 font-bold text-blue-300 leading-none shrink-0"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-20 font-semibold text-grey-900 mb-8">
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

      {siteConfig.trustPoints.length > 0 && (
        <Section tone="white">
          <Container>
            <div className="max-w-prose mb-32">
              <p className="eyebrow m-0 mb-8">How we work</p>
              <h2>Why local homeowners call us</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-32 md:gap-48">
              {siteConfig.trustPoints.map((point) => (
                <div key={point.title}>
                  <h3 className="text-18 font-semibold text-grey-900 mb-8">
                    {point.title}
                  </h3>
                  <p className="text-16 text-grey-700 m-0">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <Section tone="grey">
        <Container>
          <div className="max-w-prose mb-32">
            <p className="eyebrow m-0 mb-8">Local coverage</p>
            <h2 className="mb-16">Suburbs we cover from Rouse Hill</h2>
            <p className="text-16 text-grey-700 m-0">
              Based in Rouse Hill, we attend burst pipes and concealed leaks
              across The Hills District and north-west Sydney. Read our{" "}
              <Link
                href="/areas"
                className="font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
              >
                service area guide
              </Link>{" "}
              or{" "}
              <Link
                href="/blog"
                className="font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
              >
                burst pipe advice articles
              </Link>
              .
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

      <Section tone="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 lg:gap-48 items-start">
            <div className="lg:col-span-4">
              <p className="eyebrow m-0 mb-8">Answers</p>
              <h2 className="mb-16">Frequently asked questions</h2>
              <p className="text-16 text-grey-700 m-0 mb-16">
                Straight answers on shutting water off, rental rules, insurance
                photos and how quotes are worked out.
              </p>
              <Link
                href="/blog"
                className="inline-flex items-center gap-8 py-12 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
              >
                <span>Read our homeowner guides</span>
                <ArrowRightIcon />
              </Link>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-12">
              {homeFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded bg-grey-50 px-24 py-8"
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

      {showReviews && (
        <Section tone="grey">
          <Container>
            <div className="max-w-prose mb-32">
              <p className="eyebrow m-0 mb-8">Customer feedback</p>
              <h2>Recent work in the area</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
              {siteConfig.reviews.map((review) => (
                <blockquote
                  key={`${review.author}-${review.suburb}`}
                  className="m-0 rounded bg-white p-24"
                >
                  <p className="text-16 text-grey-700 m-0 mb-12">
                    {review.text}
                  </p>
                  <footer className="text-14 font-semibold text-grey-900">
                    {review.author}, {review.suburb}
                  </footer>
                </blockquote>
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
