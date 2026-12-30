import Link from "next/link";
import { siteConfig, getPhoneHref } from "@/config/site";
import { services } from "@/content/services";
import { locations } from "@/content/locations";
import { Container } from "@/components/Container";

export function Footer() {
  const phoneHref = getPhoneHref();

  return (
    <footer className="bg-grey-900 text-grey-300 pt-64 pb-96 md:pb-64">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-32 md:gap-48">
          <div>
            <h2 className="text-16 font-semibold text-white mb-16">Services</h2>
            <ul className="flex flex-col gap-8 list-none p-0 m-0">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center py-12 text-14 text-grey-300 hover:text-white underline underline-offset-4"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center py-12 text-14 text-grey-300 hover:text-white underline underline-offset-4"
                >
                  All burst pipe services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-16 font-semibold text-white mb-16">Areas</h2>
            <ul className="flex flex-col gap-8 list-none p-0 m-0">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center py-12 text-14 text-grey-300 hover:text-white underline underline-offset-4"
                >
                  {siteConfig.suburb}
                </Link>
              </li>
              {locations.map((location) => (
                <li key={location.slug}>
                  <Link
                    href={`/areas/${location.slug}`}
                    className="inline-flex items-center py-12 text-14 text-grey-300 hover:text-white underline underline-offset-4"
                  >
                    {location.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/areas"
                  className="inline-flex items-center py-12 text-14 text-grey-300 hover:text-white underline underline-offset-4"
                >
                  All Hills District areas
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-16 font-semibold text-white mb-16">Contact</h2>
            <div className="flex flex-col gap-12 text-14">
              <p className="m-0 font-semibold text-white">{siteConfig.name}</p>
              <p className="m-0">
                <a
                  href={phoneHref}
                  className="inline-flex items-center py-12 font-semibold text-white hover:text-blue-100 underline underline-offset-4"
                >
                  Call {siteConfig.phone}
                </a>
              </p>
              {siteConfig.hours && (
                <p className="m-0 text-grey-300">Open {siteConfig.hours}</p>
              )}
              <p className="m-0 text-grey-300">
                Serving {siteConfig.suburb} {siteConfig.state} {siteConfig.postcode} and surrounding suburbs
              </p>
              {siteConfig.email && (
                <p className="m-0">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center py-12 text-grey-300 hover:text-white underline underline-offset-4"
                  >
                    {siteConfig.email}
                  </a>
                </p>
              )}
              {siteConfig.licenceNumber && (
                <p className="m-0 text-grey-300">
                  NSW plumber licence {siteConfig.licenceNumber}
                </p>
              )}
              {siteConfig.abn && (
                <p className="m-0 text-grey-300">ABN {siteConfig.abn}</p>
              )}
              <div className="flex flex-wrap gap-16 pt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center py-12 text-grey-300 hover:text-white underline underline-offset-4"
                >
                  About us
                </Link>
                <Link
                  href="/reviews"
                  className="inline-flex items-center py-12 text-grey-300 hover:text-white underline underline-offset-4"
                >
                  Customer reviews
                </Link>
                <Link
                  href="/blog"
                  className="inline-flex items-center py-12 text-grey-300 hover:text-white underline underline-offset-4"
                >
                  Plumbing guides
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center py-12 text-grey-300 hover:text-white underline underline-offset-4"
                >
                  Contact and quote
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-48 pt-24 bg-grey-800 rounded px-24 py-16">
          <p className="m-0 text-12 text-grey-300 max-w-none">
            {siteConfig.name}, {siteConfig.suburb} {siteConfig.state}{" "}
            {siteConfig.postcode}.
          </p>
        </div>
      </Container>
    </footer>
  );
}
