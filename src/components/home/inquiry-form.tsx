"use client";

import { FormEvent, useState } from "react";
import { CALL_TO_BOOK_NUMBER, stayOptions, WHATSAPP_NUMBER } from "@/data/site";

type FormState = {
  name: string;
  phone: string;
  email: string;
  location: string;
  checkIn: string;
  checkOut: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  location: stayOptions[0] ?? "",
  checkIn: "",
  checkOut: "",
  message: "",
};

export function InquiryForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setForm(initialState);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-6">
        <span className="eyebrow">Book Your Stay</span>
        <h2 className="font-heading text-5xl leading-none text-[color:var(--color-espresso)] sm:text-6xl">
          Tell us where you want to slow down next.
        </h2>
        <p className="max-w-xl text-base leading-8 text-[color:var(--color-ink)]/72 sm:text-lg">
          Share your dates, destination, or hosting needs and ELARA will guide
          you toward the right stay or partnership setup.
        </p>

        <div className="luxury-card gold-ring rounded-[2rem] p-6 sm:p-8">
          <p className="text-sm uppercase tracking-[0.32em] text-[color:var(--color-primary)]/70">
            Direct Concierge
          </p>
          <p className="mt-4 font-heading text-3xl text-[color:var(--color-espresso)]">
            Prefer instant assistance?
          </p>
          <p className="mt-3 text-sm leading-7 text-[color:var(--color-ink)]/70">
            Call to book at <span className="font-semibold">{CALL_TO_BOOK_NUMBER}</span> or
            message ELARA directly on WhatsApp for a faster response.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20ELARA%2C%20I%20want%20to%20book%20a%20stay.`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[color:var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[color:var(--color-espresso)]"
          >
            Book on WhatsApp
          </a>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="luxury-card gold-ring rounded-[2rem] p-6 sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Name"
            value={form.name}
            onChange={(value) => setForm((current) => ({ ...current, name: value }))}
            placeholder="Your full name"
          />
          <Field
            label="Phone"
            value={form.phone}
            onChange={(value) => setForm((current) => ({ ...current, phone: value }))}
            placeholder="+91 98765 43210"
            type="tel"
          />
          <Field
            label="Email"
            value={form.email}
            onChange={(value) => setForm((current) => ({ ...current, email: value }))}
            placeholder="you@example.com"
            type="email"
          />
          <SelectField
            label="Stay Location"
            value={form.location}
            onChange={(value) =>
              setForm((current) => ({ ...current, location: value }))
            }
          />
          <Field
            label="Check-in Date"
            value={form.checkIn}
            onChange={(value) =>
              setForm((current) => ({ ...current, checkIn: value }))
            }
            type="date"
          />
          <Field
            label="Check-out Date"
            value={form.checkOut}
            onChange={(value) =>
              setForm((current) => ({ ...current, checkOut: value }))
            }
            type="date"
          />
          <label className="sm:col-span-2">
            <span className="mb-2 block text-sm font-semibold text-[color:var(--color-ink)]">
              Message
            </span>
            <textarea
              value={form.message}
              onChange={(event) =>
                setForm((current) => ({ ...current, message: event.target.value }))
              }
              placeholder="Tell us about your stay, your guests, or your property."
              rows={5}
              className="min-h-32 w-full rounded-[1.4rem] border border-[rgba(91,58,46,0.12)] bg-white/75 px-4 py-3 text-sm text-[color:var(--color-ink)] outline-none transition focus:border-[rgba(185,155,107,0.8)] focus:ring-2 focus:ring-[rgba(185,155,107,0.2)]"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center justify-center rounded-full bg-[color:var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[color:var(--color-espresso)] disabled:cursor-wait disabled:opacity-80"
          >
            {status === "loading" ? "Sending..." : "Submit Inquiry"}
          </button>
          <p className="text-sm text-[color:var(--color-ink)]/70">
            {status === "success"
              ? "Inquiry received. Replace the API handler with your CRM or email service to go live."
              : status === "error"
                ? "Something went wrong. Please try again or message us on WhatsApp."
                : "Your form currently posts to a simple internal API route for easy deployment and extension."}
          </p>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label>
      <span className="mb-2 block text-sm font-semibold text-[color:var(--color-ink)]">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-12 w-full rounded-[1.4rem] border border-[rgba(91,58,46,0.12)] bg-white/75 px-4 text-sm text-[color:var(--color-ink)] outline-none transition focus:border-[rgba(185,155,107,0.8)] focus:ring-2 focus:ring-[rgba(185,155,107,0.2)]"
        required={label !== "Message"}
      />
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label>
      <span className="mb-2 block text-sm font-semibold text-[color:var(--color-ink)]">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-[1.4rem] border border-[rgba(91,58,46,0.12)] bg-white/75 px-4 text-sm text-[color:var(--color-ink)] outline-none transition focus:border-[rgba(185,155,107,0.8)] focus:ring-2 focus:ring-[rgba(185,155,107,0.2)]"
      >
        {stayOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
