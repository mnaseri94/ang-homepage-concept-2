"use client";

import { FormEvent, useState } from "react";

type FormState = {
  fullName: string;
  company: string;
  email: string;
  country: string;
  message: string;
  consent: boolean;
};

const initialState: FormState = {
  fullName: "",
  company: "",
  email: "",
  country: "",
  message: "",
  consent: false,
};

type Errors = Partial<Record<keyof FormState, string>>;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const validate = (): Errors => {
    const next: Errors = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!form.company.trim()) next.company = "Please enter your company name.";
    if (!form.email.trim()) next.email = "Please enter your business email.";
    else if (!emailPattern.test(form.email))
      next.email = "Please enter a valid email address.";
    if (!form.country.trim()) next.country = "Please enter your country.";
    if (!form.consent) next.consent = "Consent is required to submit this form.";
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // PLACEHOLDER — replace with a real endpoint/CRM integration:
    // await fetch("/api/trade-enquiry", { method: "POST", body: JSON.stringify(form) });
    console.log("ANG trade enquiry submitted (placeholder):", form);
    setStatus("success");
    setForm(initialState);
  };

  const inputClass =
    "w-full bg-transparent border-b border-ink/25 focus:border-ink py-3 text-ink placeholder:text-ink/40 outline-none transition-colors";

  return (
    <section id="contact" className="bg-paper py-16 md:py-24 border-t border-line">
      <div className="max-w-content mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-12 md:gap-16">
        <div>
          <h2 className="font-head font-bold text-3xl md:text-5xl text-ink mb-6">
            Let&rsquo;s Discuss Your Panel Requirement
          </h2>
          <p className="text-ink/60 leading-relaxed max-w-md">
            Request samples, technical documents, colour collections or
            trade information from the ANG export team.
          </p>
          <p className="text-ink/50 text-sm mt-8">
            info@ang.example
            <br />
            Contact details to be confirmed
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-label="Trade enquiry form">
          {status === "success" && (
            <p role="status" className="bg-petrol/10 border border-petrol text-petrol text-sm px-4 py-3">
              Thank you. Your enquiry has been recorded. (Demo form — not
              yet connected to a live backend.)
            </p>
          )}

          <div>
            <label htmlFor="fullName" className="sr-only">Full Name</label>
            <input
              id="fullName"
              type="text"
              placeholder="Full Name"
              className={inputClass}
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
            />
            {errors.fullName && (
              <p id="fullName-error" className="text-petrol text-xs mt-1">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor="company" className="sr-only">Company</label>
            <input
              id="company"
              type="text"
              placeholder="Company"
              className={inputClass}
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              aria-invalid={!!errors.company}
              aria-describedby={errors.company ? "company-error" : undefined}
            />
            {errors.company && (
              <p id="company-error" className="text-petrol text-xs mt-1">{errors.company}</p>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="email" className="sr-only">Business Email</label>
              <input
                id="email"
                type="email"
                placeholder="Business Email"
                className={inputClass}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p id="email-error" className="text-petrol text-xs mt-1">{errors.email}</p>
              )}
            </div>
            <div>
              <label htmlFor="country" className="sr-only">Country</label>
              <input
                id="country"
                type="text"
                placeholder="Country"
                className={inputClass}
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                aria-invalid={!!errors.country}
                aria-describedby={errors.country ? "country-error" : undefined}
              />
              {errors.country && (
                <p id="country-error" className="text-petrol text-xs mt-1">{errors.country}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="message" className="sr-only">Message</label>
            <textarea
              id="message"
              placeholder="Message"
              rows={3}
              className={inputClass}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </div>

          <div>
            <label className="flex items-start gap-3 text-sm text-ink/70">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                aria-invalid={!!errors.consent}
                aria-describedby={errors.consent ? "consent-error" : undefined}
                className="mt-1"
              />
              I consent to ANG contacting me regarding this enquiry.
            </label>
            {errors.consent && (
              <p id="consent-error" className="text-petrol text-xs mt-1">{errors.consent}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto bg-ink text-paper font-head text-sm uppercase tracking-wide px-8 py-3.5 hover:bg-petrol transition-colors"
          >
            Submit Trade Enquiry
          </button>
        </form>
      </div>
    </section>
  );
}
