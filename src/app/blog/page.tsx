import Link from "next/link";
import { siteConfig, getPhoneHref } from "@/config/site";
import { getPublishedPosts } from "@/content/posts";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { ArrowRightIcon, PhoneIcon } from "@/components/icons";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: `Burst Pipe Guides Rouse Hill | ${siteConfig.name}`,
  description:
    "Practical burst pipe and water shut-off guides for Rouse Hill homeowners and renters: what to do first, finding your meter and repair cost factors.",
  path: "/blog",
});

function formatAusDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function BlogIndexPage() {
  const publishedPosts = getPublishedPosts();
  const phoneHref = getPhoneHref();

  return (
    <>
      <Section tone="white">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog" },
            ]}
          />

          <div className="max-w-prose">
            <p className="eyebrow m-0 mb-8">Homeowner guides</p>
            <h1 className="mb-16">Burst pipe and water leak guides</h1>
            <p className="text-18 text-grey-700 m-0">
              Plain explanations written for Rouse Hill and Hills District
              homeowners on stopping water quickly, finding your meter and
              understanding how repairs are priced.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="grey">
        <Container>
          <ul className="flex flex-col gap-16 list-none p-0 m-0">
            {publishedPosts.map((post) => (
              <li key={post.slug}>
                <article className="rounded bg-white p-24 md:p-32">
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-8 mb-8">
                    <h2 className="text-20 md:text-24 font-semibold text-grey-900">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-grey-900 hover:text-blue-700 underline underline-offset-4"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <div className="flex items-center gap-16 text-14 text-grey-500 shrink-0">
                      <time dateTime={post.date}>
                        {formatAusDate(post.date)}
                      </time>
                      <span>{post.readingTime}</span>
                    </div>
                  </div>
                  <p className="text-16 text-grey-700 m-0 mb-12">
                    {post.summary}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-8 py-12 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
                  >
                    <span>Read guide</span>
                    <ArrowRightIcon />
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="blue">
        <Container>
          <div className="max-w-prose">
            <h2 className="text-white mb-16">
              Dealing with a live burst pipe now
            </h2>
            <p className="text-16 text-blue-100 m-0 mb-24">
              Turn off your street water meter tap clockwise first, then call
              our direct Rouse Hill line for help.
            </p>
            <div className="flex flex-wrap items-center gap-16">
              <Button href={phoneHref} variant="primary">
                <PhoneIcon />
                <span>Call {siteConfig.phone}</span>
              </Button>
              <Button href="/services" variant="on-dark">
                View repair services
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
