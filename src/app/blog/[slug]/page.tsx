import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig, getPhoneHref } from "@/config/site";
import { getPublishedPosts, getPostBySlug } from "@/content/posts";
import { getServiceBySlug } from "@/content/services";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { renderLinkedParagraph } from "@/components/RichTextLinks";
import { ArrowRightIcon, PhoneIcon } from "@/components/icons";
import { buildBlogPostingJsonLd, buildPageMetadata } from "@/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

function formatAusDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return {};
  }

  return buildPageMetadata({
    title: `${post.metaTitlePart} | ${siteConfig.name}`,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const phoneHref = getPhoneHref();
  const relatedServices = post.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedPosts = getPublishedPosts().filter(
    (item) => item.slug !== post.slug
  );

  return (
    <>
      <JsonLd data={buildBlogPostingJsonLd(post)} />

      <Section tone="white">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
          />

          <article className="max-w-prose">
            <div className="flex flex-wrap items-center gap-16 text-14 text-grey-500 mb-12">
              <time dateTime={post.date}>{formatAusDate(post.date)}</time>
              <span>{post.readingTime}</span>
            </div>

            <h1 className="mb-24">{post.title}</h1>

            <p className="text-18 text-grey-700 m-0 mb-32">{post.intro}</p>

            <div className="flex flex-col gap-32">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="mb-12">{section.heading}</h2>
                  <div className="flex flex-col gap-16">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-16 text-grey-700 m-0">
                        {renderLinkedParagraph(paragraph)}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {relatedServices.length > 0 && (
              <aside
                aria-label="Related services"
                className="mt-48 rounded bg-grey-50 p-24"
              >
                <h2 className="text-20 font-semibold text-grey-900 mb-12">
                  Related services
                </h2>
                <ul className="flex flex-col gap-8 list-none p-0 m-0">
                  {relatedServices.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-8 py-8 text-16 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
                      >
                        <span>{service.title} in Rouse Hill</span>
                        <ArrowRightIcon />
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            {relatedPosts.length > 0 && (
              <p className="mt-32 text-16 text-grey-700 m-0">
                Related posts:{" "}
                {relatedPosts.map((other, index) => (
                  <span key={other.slug}>
                    {index > 0 && ", "}
                    <Link
                      href={`/blog/${other.slug}`}
                      className="font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
                    >
                      {other.title}
                    </Link>
                  </span>
                ))}
                .
              </p>
            )}
          </article>
        </Container>
      </Section>

      <Section tone="blue">
        <Container>
          <div className="max-w-prose">
            <h2 className="text-white mb-16">
              Need a licensed plumber in Rouse Hill
            </h2>
            <p className="text-16 text-blue-100 m-0 mb-24">
              Call us directly if water is leaking now, or request a callback
              and we will talk you through isolating the line.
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
