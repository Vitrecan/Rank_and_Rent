"use client";

import { useState, type FormEvent } from "react";
import { siteConfig, getPhoneHref } from "@/config/site";
import { PhoneIcon } from "@/components/icons";

export function CallbackForm() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [suburb, setSuburb] = useState("");
  const [details, setDetails] = useState("");
  const [waterRunning, setWaterRunning] = useState<"yes" | "no" | "">("");
  const [honeypot, setHoneypot] = useState("");

  const phoneHref = getPhoneHref();

  if (!siteConfig.formEndpoint) {
    return (
      <div className="rounded bg-grey-100 p-24 md:p-32">
        <h3 className="text-20 font-semibold text-grey-900 mb-12">
          Call straight away for urgent help
        </h3>
        <p className="text-16 text-grey-700 m-0 mb-24">
          If water is escaping now, phoning is the fastest way to reach a
          licensed local plumber and talk through shutting off your main tap.
        </p>
        <a
          href={phoneHref}
          className="inline-flex items-center justify-center gap-8 rounded bg-amber-500 px-24 py-12 min-h-[48px] text-16 font-semibold text-grey-900 shadow-2 hover:bg-amber-400 active:bg-amber-600 no-underline"
        >
          <PhoneIcon />
          <span>Call {siteConfig.phone}</span>
        </a>
        {siteConfig.hours && (
          <p className="text-14 text-grey-600 m-0 mt-16">
            Open {siteConfig.hours}
          </p>
        )}
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (honeypot) {
      setStatus("success");
      return;
    }

    setSubmitting(true);
    setStatus("idle");

    try {
      const response = await fetch(siteConfig.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          mobile,
          suburb,
          details,
          waterRunning,
        }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setName("");
      setMobile("");
      setSuburb("");
      setDetails("");
      setWaterRunning("");
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded bg-grey-100 p-24 md:p-32 flex flex-col gap-16"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="callback-company">Company</label>
        <input
          id="callback-company"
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
          htmlFor="callback-name"
          className="block text-14 font-semibold text-grey-900 mb-8"
        >
          Name
        </label>
        <input
          id="callback-name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded bg-white border border-grey-400 px-16 py-12 min-h-[48px] text-16 text-grey-900"
        />
      </div>

      <div>
        <label
          htmlFor="callback-mobile"
          className="block text-14 font-semibold text-grey-900 mb-8"
        >
          Mobile
        </label>
        <input
          id="callback-mobile"
          name="mobile"
          type="tel"
          required
          value={mobile}
          onChange={(event) => setMobile(event.target.value)}
          className="w-full rounded bg-white border border-grey-400 px-16 py-12 min-h-[48px] text-16 text-grey-900"
        />
      </div>

      <div>
        <label
          htmlFor="callback-suburb"
          className="block text-14 font-semibold text-grey-900 mb-8"
        >
          Suburb
        </label>
        <input
          id="callback-suburb"
          name="suburb"
          type="text"
          required
          value={suburb}
          onChange={(event) => setSuburb(event.target.value)}
          className="w-full rounded bg-white border border-grey-400 px-16 py-12 min-h-[48px] text-16 text-grey-900"
        />
      </div>

      <fieldset className="border-0 p-0 m-0">
        <legend className="text-14 font-semibold text-grey-900 mb-8">
          Is water still running?
        </legend>
        <div className="flex flex-wrap gap-16">
          <label className="inline-flex items-center gap-8 min-h-[48px] px-16 rounded bg-white border border-grey-400 cursor-pointer text-16 text-grey-900">
            <input
              type="radio"
              name="waterRunning"
              value="yes"
              required
              checked={waterRunning === "yes"}
              onChange={() => setWaterRunning("yes")}
              className="w-[20px] h-[20px] accent-blue-600"
            />
            <span>Yes</span>
          </label>
          <label className="inline-flex items-center gap-8 min-h-[48px] px-16 rounded bg-white border border-grey-400 cursor-pointer text-16 text-grey-900">
            <input
              type="radio"
              name="waterRunning"
              value="no"
              required
              checked={waterRunning === "no"}
              onChange={() => setWaterRunning("no")}
              className="w-[20px] h-[20px] accent-blue-600"
            />
            <span>No, main is off</span>
          </label>
        </div>
      </fieldset>

      <div>
        <label
          htmlFor="callback-details"
          className="block text-14 font-semibold text-grey-900 mb-8"
        >
          What&apos;s happening?
        </label>
        <textarea
          id="callback-details"
          name="details"
          rows={4}
          required
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          className="w-full rounded bg-white border border-grey-400 px-16 py-12 text-16 text-grey-900"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center rounded bg-blue-600 px-24 py-12 min-h-[48px] text-16 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {submitting ? "Sending request" : "Request a callback"}
      </button>

      {status === "success" && (
        <p role="status" className="text-14 font-semibold text-grey-900 m-0">
          Callback request sent. If water is still escaping, call{" "}
          <a
            href={phoneHref}
            className="text-blue-600 underline underline-offset-4"
          >
            {siteConfig.phone}
          </a>{" "}
          straight away.
        </p>
      )}

      {status === "error" && (
        <p role="alert" className="text-14 font-semibold text-grey-900 m-0">
          We could not send your request online. Please call{" "}
          <a
            href={phoneHref}
            className="text-blue-600 underline underline-offset-4"
          >
            {siteConfig.phone}
          </a>{" "}
          directly.
        </p>
      )}
    </form>
  );
}
