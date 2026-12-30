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
  title: `What Our Customers Say About Us | ${siteConfig.name}`,
  description: `Read what local homeowners in ${siteConfig.suburb} and The Hills District say about ${siteConfig.name}.`,
  path: "/reviews",
});

export default function ReviewsPage() {
  const phoneHref = getPhoneHref();
  const hasReviews = siteConfig.showReviews && siteConfig.reviews.length > 0;

  return (
    <>
      <Section tone="blue">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "What Our Customers Say" },
            ]}
          />
          <div className="max-w-[760px] mt-16">
            <p className="text-12 font-bold uppercase tracking-[0.06em] text-amber-400 m-0 mb-12">
              Customer Feedback
            </p>
            <h1 className="text-white mb-16">
              What our customers say about us
            </h1>
            <p className="text-18 text-blue-100 m-0 mb-24">
              Honest feedback from homeowners and property managers across{" "}
              {siteConfig.suburb} and The Hills District.
            </p>
            <div className="flex flex-wrap items-center gap-16">
              <Button href={phoneHref} variant="primary">
                <PhoneIcon />
                <span>Call {siteConfig.phone}</span>
              </Button>
              <Button href="/contact" variant="on-dark">
                Request a Quote
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          {hasReviews ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-24">
              {siteConfig.reviews.map((review, index) => (
                <article
                  key={`${review.author}-${index}`}
                  className="rounded bg-grey-50 border border-grey-200 border-t-4 border-t-amber-500 p-24 flex flex-col justify-between gap-16 shadow-1"
                >
                  <div>
                    <p
                      className="text-14 font-bold text-amber-600 m-0 mb-12"
                      aria-label="5 out of 5 stars"
                    >
                      ★★★★★
                    </p>
                    <p className="text-16 text-grey-800 m-0">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>
                  <footer className="text-14 text-grey-600 border-t border-grey-200 pt-12">
                    <strong className="text-grey-900">{review.author}</strong>
                    {review.suburb ? ` · ${review.suburb}` : ""}
                  </footer>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded bg-grey-50 border border-grey-200 border-l-4 border-l-amber-500 p-24 md:p-32 max-w-[760px]">
              <h2 className="text-24 font-bold text-grey-900 mb-12">
                Verified customer reviews
              </h2>
              <p className="text-16 text-grey-700 m-0 mb-16">
                We only publish genuine feedback from customers we have
                completed work for. Once your job is finished, we welcome your
                honest review on how we handled the callout, communication, and
                repair.
              </p>
              <p className="text-14 text-grey-600 m-0">
                Have we recently repaired a burst pipe at your place?{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
                >
                  Get in touch
                </Link>{" "}
                or call us on{" "}
                <a
                  href={phoneHref}
                  className="font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
                >
                  {siteConfig.phone}
                </a>
                .
              </p>
            </div>
          )}
        </Container>
      </Section>

      <Section tone="grey">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-grey-900 mb-16">Book a local plumber</h2>
              <p className="text-16 text-grey-700 m-0">
                Need a burst pipe checked or an upfront quote? Fill out the form
                and we will call or email to confirm.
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
