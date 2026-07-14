"use client";

import { useState, type FormEvent } from "react";
import { company } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const inputClasses =
  "w-full rounded border border-line bg-white px-4 py-3 text-ink placeholder:text-slate-400 outline-none transition-colors focus:border-accent";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Hook this up to an email service / API route when going live.
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-paper py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Info */}
          <div>
            <SectionHeading
              eyebrow="Contact & Enquiry"
              title="Let's Discuss Your Next Project"
              description="Request our detailed company profile, share a tender enquiry, or talk to our engineering team about an upcoming project."
            />

            <Reveal delay={150}>
              <ul className="mt-10 space-y-6 text-slate-600">
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-accent/10 text-accent">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                      <path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </span>
                  <span className="leading-relaxed">{company.address}</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-accent/10 text-accent">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                      <path d="M4 5c0 8 7 15 15 15l2-4-4-2-2 2c-3-1.5-5.5-4-7-7l2-2-2-4-4 2z" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span>
                    <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-accent">
                      {company.phone}
                    </a>
                    <span className="block text-sm text-slate-500">Landline: {company.landline}</span>
                  </span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-accent/10 text-accent">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 7l9 6 9-6" />
                    </svg>
                  </span>
                  <a href={`mailto:${company.email}`} className="transition-colors hover:text-accent">
                    {company.email}
                  </a>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={250}>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={`mailto:${company.email}?subject=Request%20Company%20Profile`}
                  className="rounded border border-accent px-6 py-3 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
                >
                  Request Company Profile
                </a>
                <a
                  href={`mailto:${company.email}?subject=Brochure%20Request`}
                  className="rounded border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Download Brochure
                </a>
              </div>
            </Reveal>
          </div>

          {/* Enquiry form */}
          <Reveal delay={200}>
            <div className="rounded-lg bg-white p-8 shadow-sm ring-1 ring-line sm:p-10">
              {submitted ? (
                <div className="flex h-full min-h-80 flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <h3 className="mt-6 text-2xl font-bold text-ink">Thank You!</h3>
                  <p className="mt-3 max-w-sm text-slate-600">
                    Your enquiry has been received. Our team will get back to you within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-sm font-semibold text-accent hover:underline"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold text-ink">Send an Enquiry</h3>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
                        Full Name *
                      </label>
                      <input id="name" name="name" type="text" required placeholder="Your name" className={inputClasses} />
                    </div>
                    <div>
                      <label htmlFor="organisation" className="mb-2 block text-sm font-medium text-slate-700">
                        Organisation
                      </label>
                      <input
                        id="organisation"
                        name="organisation"
                        type="text"
                        placeholder="Company / Department"
                        className={inputClasses}
                      />
                    </div>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                        Email *
                      </label>
                      <input id="email" name="email" type="email" required placeholder="you@example.com" className={inputClasses} />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-700">
                        Phone
                      </label>
                      <input id="phone" name="phone" type="tel" placeholder="+91" className={inputClasses} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="mb-2 block text-sm font-medium text-slate-700">
                      Enquiry Type
                    </label>
                    <select id="subject" name="subject" className={`${inputClasses} [&>option]:text-ink`} defaultValue="Discuss a Project">
                      <option>Discuss a Project</option>
                      <option>Request Company Profile</option>
                      <option>Download Brochure</option>
                      <option>Tender / Pre-qualification</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Tell us about your project or enquiry…"
                      className={`${inputClasses} resize-y`}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded bg-accent px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent-dark"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
