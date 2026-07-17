"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function NewsletterBand() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    // PLACEHOLDER — connect to a real mailing-list provider before launch.
    console.log("ANG trade updates signup (placeholder):", email);
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="bg-sand/40 border-t border-line">
      <div className="max-w-content mx-auto px-6 md:px-10 py-14 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-head font-bold text-2xl md:text-3xl text-ink mb-2">
            Trade Updates from ANG
          </h2>
          <p className="text-ink/60 text-sm max-w-sm">
            Product additions, colour collections and trade information —
            sent occasionally.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex w-full md:w-auto max-w-md gap-0"
          aria-label="Trade updates signup"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Business email
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="Business email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-paper border border-ink/20 px-4 py-3 text-sm text-ink outline-none focus:border-ink"
          />
          <button
            type="submit"
            className="shrink-0 bg-ink text-paper px-5 flex items-center justify-center hover:bg-petrol transition-colors"
            aria-label="Subscribe"
          >
            <ArrowRight size={18} />
          </button>
        </form>
      </div>
      {submitted && (
        <p role="status" className="max-w-content mx-auto px-6 md:px-10 pb-8 text-sm text-petrol">
          Thanks — you&rsquo;re on the list. (Demo form — not yet connected
          to a live mailing service.)
        </p>
      )}
    </section>
  );
}
