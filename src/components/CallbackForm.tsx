"use client";

import { useState, type FormEvent } from "react";
import { siteConfig, getPhoneHref } from "@/config/site";
import { services } from "@/content/services";
import { PhoneIcon } from "@/components/icons";

export function CallbackForm() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [servicePackage, setServicePackage] = useState("");
  const [details, setDetails] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const phoneHref = getPhoneHref();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (honeypot) {
      setStatus("success");
      return;
    }

    setSubmitting(true);
    setStatus("idle");

    try {
      if (siteConfig.formEndpoint) {
        const response = await fetch(siteConfig.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            phone,
            email,
            servicePackage,
            details,
          }),
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }
      }

      setStatus("success");
      setName("");
      setPhone("");
      setEmail("");
      setServicePackage("");
      setDetails("");
      setAgreed(false);
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded bg-white border-2 border-grey-300 border-t-4 border-t-amber-500 p-24 md:p-32 shadow-3 flex flex-col gap-16 text-grey-900"
    >
      <div>
        <h3 className="text-24 font-bold text-grey-900 m-0">Get a Quote</h3>
        <p className="text-14 text-grey-600 m-0 mt-4">
          Tell us what you need and we&apos;ll call or email to confirm.
        </p>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="quote-company">Company</label>
        <input
          id="quote-company"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor="quote-name"
          className="block text-14 font-semibold text-grey-900 mb-4"
        >
          Name
        </label>
        <input
          id="quote-name"
          name="name"
          type="text"
          required
          placeholder="Your full name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded bg-grey-50 border border-grey-300 px-16 py-12 min-h-[48px] text-16 text-grey-900 focus:outline-none focus:border-blue-600"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-16">
        <div>
          <label
            htmlFor="quote-phone"
            className="block text-14 font-semibold text-grey-900 mb-4"
          >
            Phone
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            required
            placeholder="04XX XXX XXX"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="w-full rounded bg-grey-50 border border-grey-300 px-16 py-12 min-h-[48px] text-16 text-grey-900 focus:outline-none focus:border-blue-600"
          />
        </div>

        <div>
          <label
            htmlFor="quote-email"
            className="block text-14 font-semibold text-grey-900 mb-4"
          >
            Email
          </label>
          <input
            id="quote-email"
            name="email"
            type="email"
            required
            placeholder="you@example.com.au"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded bg-grey-50 border border-grey-300 px-16 py-12 min-h-[48px] text-16 text-grey-900 focus:outline-none focus:border-blue-600"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="quote-package"
          className="block text-14 font-semibold text-grey-900 mb-4"
        >
          Service Package
        </label>
        <select
          id="quote-package"
          name="servicePackage"
          required
          value={servicePackage}
          onChange={(event) => setServicePackage(event.target.value)}
          className="w-full rounded bg-grey-50 border border-grey-300 px-16 py-12 min-h-[48px] text-16 text-grey-900 focus:outline-none focus:border-blue-600"
        >
          <option value="">Select package</option>
          {services.map((service) => (
            <option key={service.slug} value={service.title}>
              {service.title}
            </option>
          ))}
          <option value="General Plumbing / Other">
            General Plumbing / Not Sure
          </option>
        </select>
      </div>

      <div>
        <label
          htmlFor="quote-details"
          className="block text-14 font-semibold text-grey-900 mb-4"
        >
          Property &amp; Job Details
        </label>
        <textarea
          id="quote-details"
          name="details"
          rows={3}
          required
          placeholder="Suburb, where the leak or issue is, and any urgent details..."
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          className="w-full rounded bg-grey-50 border border-grey-300 px-16 py-12 text-16 text-grey-900 focus:outline-none focus:border-blue-600"
        />
      </div>

      <label className="flex items-start gap-12 cursor-pointer text-12 text-grey-600">
        <input
          type="checkbox"
          required
          checked={agreed}
          onChange={(event) => setAgreed(event.target.checked)}
          className="mt-4 h-16 w-16 shrink-0 accent-amber-500"
        />
        <span>
          By submitting this request, I confirm that the information I have
          provided is accurate and complete, and that I have read and agree to
          the Terms &amp; Conditions.
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded bg-amber-500 px-24 py-12 min-h-[48px] text-16 font-bold uppercase tracking-wide text-grey-900 shadow-2 hover:bg-amber-400 active:bg-amber-600 disabled:opacity-60 cursor-pointer border-0"
      >
        {submitting ? "Sending..." : "Get My Quote"}
      </button>

      {status === "success" && (
        <div
          role="status"
          className="rounded bg-blue-100 border border-blue-300 p-16 text-14 text-grey-900"
        >
          <p className="font-semibold m-0">Quote request received.</p>
          <p className="m-0 mt-4">
            Thanks for reaching out. We will call or email you shortly to
            confirm. For urgent water leaks, call{" "}
            <a
              href={phoneHref}
              className="font-bold text-blue-700 underline underline-offset-4"
            >
              {siteConfig.phone}
            </a>
            .
          </p>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="rounded bg-grey-100 border border-grey-400 p-16 text-14 text-grey-900"
        >
          <p className="font-semibold m-0">
            Could not send your request online.
          </p>
          <p className="m-0 mt-4">
            Please call us directly on{" "}
            <a
              href={phoneHref}
              className="inline-flex items-center gap-4 font-bold text-blue-700 underline"
            >
              <PhoneIcon />
              <span>{siteConfig.phone}</span>
            </a>
            .
          </p>
        </div>
      )}
    </form>
  );
}
