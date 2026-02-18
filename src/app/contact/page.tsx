"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-16">
        <h1 className="text-2xl font-bold text-foreground">Thanks for reaching out</h1>
        <p className="mt-2 text-foreground/80 text-center max-w-md">
          We’ll get back to you soon. In the meantime, feel free to email us
          directly at{" "}
          <a href="mailto:hello@example.com" className="text-accent font-semibold hover:underline">
            hello@example.com
          </a>
          .
        </p>
        <Link href="/" className="mt-8 text-accent font-semibold hover:underline min-h-[44px] flex items-center">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] px-4 py-16 sm:py-24">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
          Get started
        </h1>
        <p className="mt-2 text-foreground/80">
          Short form—no hassle. We’ll reply quickly.
        </p>
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="mt-1 block w-full min-h-[44px] rounded-lg border border-primary/30 bg-white px-3 py-2 text-foreground touch-manipulation"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 block w-full min-h-[44px] rounded-lg border border-primary/30 bg-white px-3 py-2 text-foreground touch-manipulation"
            />
          </div>
          <div>
            <label htmlFor="business" className="block text-sm font-medium text-foreground">
              Business type (e.g. roofing, HVAC)
            </label>
            <input
              id="business"
              name="business"
              type="text"
              className="mt-1 block w-full min-h-[44px] rounded-lg border border-primary/30 bg-white px-3 py-2 text-foreground touch-manipulation"
            />
          </div>
          <div>
            <label htmlFor="interest" className="block text-sm font-medium text-foreground">
              What are you interested in?
            </label>
            <select
              id="interest"
              name="interest"
              className="mt-1 block w-full min-h-[44px] rounded-lg border border-primary/30 bg-white px-3 py-2 text-foreground touch-manipulation"
            >
              <option value="free-mockup">Free mockup (just looking)</option>
              <option value="basic">Basic — $500</option>
              <option value="standard">Standard — $1,200</option>
              <option value="premium">Premium — $2,500</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-foreground">
              Brief message (optional)
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              className="mt-1 block w-full rounded-lg border border-primary/30 bg-white px-3 py-2 text-foreground touch-manipulation"
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center font-semibold rounded-lg min-h-[44px] px-8 py-4 text-lg bg-accent text-white hover:bg-accent/90 transition-colors touch-manipulation"
          >
            Send message
          </button>
        </form>
        <p className="mt-6 text-sm text-foreground/70">
          Prefer email?{" "}
          <a href="mailto:hello@example.com" className="text-accent font-semibold hover:underline">
            hello@example.com
          </a>
        </p>
      </div>
    </div>
  );
}
