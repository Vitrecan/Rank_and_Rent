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
    "Emergency burst pipe repair in Rouse Hill NSW 2155 and The Hills District. Open 24 hours, 7 days. Fixed upfront quotes, call now or request a callback.",
  path: "/",
});

const callSteps = [
  {
    title: "Speak straight to a local plumber",
    description:
      "You talk directly with someone who knows Rouse Hill plumbing, not an interstate call centre. Tell us where water is coming from and we will confirm the isolation steps right on the call.",
  },
  {
    title: "Confirm attendance and shut down safely",
    description:
      "We take your street address and tell you clearly when we are heading out, while making sure your mains tap and hot water unit are safely turned off.",
  },
  {
    title: "Inspect the break and agree on a fixed price",
    description:
      "On site, we trace the burst pipe, explain what failed and give you a fixed written price for the repair before any tools come out.",
  },
  {
    title: "Repair, pressure test and document",
    description:
      "We cut out the split section, fit compliant pipework, test the line at full mains pressure and leave you with photos and a written repair note.",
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
  const callbackTone = showReviews ? "white" : "grey";

  return (
    <>
      <JsonLd data={buildPlumberJsonLd()} />

      <Section tone="blue">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 lg:gap-48 items-start">
            <div className="lg:col-span-7">
              <p className="text-12 font-semibold uppercase tracking-[0.06em] text-blue-100 m-0 mb-16">
                Rouse Hill and The Hills District
              </p>
              <h1 className="text-white mb-24">
                Burst pipe repair in Rouse Hill, day or night
              </h1>
              <p className="text-18 text-blue-100 m-0 mb-16">
                Water escaping inside a wall, ceiling or front yard needs to be
                stopped before it ruins plasterboard, flooring and cabinetry.
              </p>
              <p className="text-16 text-blue-100 m-0 mb-32">
                Call our local Rouse Hill plumbing line directly for step-by-step
                shut-off guidance and a fixed upfront repair quote before work
                starts.
              </p>
              <div className="flex flex-wrap items-center gap-16">
                <Button href={phoneHref} variant="primary">
                  <PhoneIcon />
                  <span>Call {siteConfig.phone}</span>
                </Button>
                <Button href="#callback" variant="on-dark">
                  or request a callback
                </Button>
              </div>
              {siteConfig.hours && (
                <p className="inline-flex items-center gap-8 text-14 text-blue-100 m-0 mt-24">
                  <ClockIcon />
                  <span>Open {siteConfig.hours}</span>
                </p>
              )}
            </div>

            <aside
              aria-label="Immediate steps while waiting"
              className="lg:col-span-5 rounded bg-blue-800 p-24 md:p-32"
            >
              <h2 className="text-20 font-semibold text-white mb-16">
                While you wait
              </h2>
              <ol className="flex flex-col gap-16 list-none p-0 m-0">
                <li className="flex gap-12 items-start">
                  <span
                    aria-hidden="true"
                    className="text-16 font-bold text-blue-200 shrink-0"
                  >
                    1.
                  </span>
                  <div>
                    <p className="text-16 font-semibold text-white m-0 mb-4">
                      Turn the water off at the meter or main tap
                    </p>
                    <p className="text-14 text-blue-100 m-0">
                      Turn the street isolation valve clockwise until it stops,
                      then open a low garden tap to bleed pressure.{" "}
                      <Link
                        href="/blog/how-to-turn-off-your-water-at-the-meter"
                        className="text-blue-100 hover:text-white underline underline-offset-4"
                      >
                        Meter shut-off guide
                      </Link>
                    </p>
                  </div>
                </li>
                <li className="flex gap-12 items-start">
                  <span
                    aria-hidden="true"
                    className="text-16 font-bold text-blue-200 shrink-0"
                  >
                    2.
                  </span>
                  <div>
                    <p className="text-16 font-semibold text-white m-0 mb-4">
                      Switch off the hot water system
                    </p>
                    <p className="text-14 text-blue-100 m-0">
                      Close the cold inlet tap under your tank or continuous-flow
                      unit and switch off its power or gas supply.
                    </p>
                  </div>
                </li>
                <li className="flex gap-12 items-start">
                  <span
                    aria-hidden="true"
                    className="text-16 font-bold text-blue-200 shrink-0"
                  >
                    3.
                  </span>
                  <div>
                    <p className="text-16 font-semibold text-white m-0 mb-4">
                      Call us and tell us what you can see
                    </p>
                    <p className="text-14 text-blue-100 m-0">
                      Let us know whether the water stopped at the meter and
                      where the leak is coming from.
                    </p>
                  </div>
                </li>
              </ol>
            </aside>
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

      <Section tone={callbackTone} id="callback">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 lg:gap-48 items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow m-0 mb-8">Get help now</p>
              <h2 className="mb-16">Call directly or request a callback</h2>
              <p className="text-16 text-grey-700 m-0 mb-24">
                If water is escaping right now, phone us straight away so we can
                talk you through shutting off the main tap and book your repair.
              </p>

              <p className="m-0 mb-12">
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-8 py-8 text-24 md:text-30 font-bold text-grey-900 hover:text-blue-700 underline underline-offset-4"
                >
                  <PhoneIcon />
                  <span>{siteConfig.phone}</span>
                </a>
              </p>

              {siteConfig.hours && (
                <p className="text-16 text-grey-700 m-0 mb-8">
                  Open {siteConfig.hours}
                </p>
              )}

              {siteConfig.email && (
                <p className="text-16 text-grey-700 m-0">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-blue-600 hover:text-blue-700 underline underline-offset-4"
                  >
                    {siteConfig.email}
                  </a>
                </p>
              )}
            </div>

            <div className="lg:col-span-7">
              <CallbackForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
