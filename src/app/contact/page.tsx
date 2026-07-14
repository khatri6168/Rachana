import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact & Enquiry — Rachana Construction Co.",
  description:
    "Request our company profile, share a tender enquiry or discuss an upcoming project with the Rachana Construction engineering team.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="/images/hero-extradosed.jpg"
        breadcrumb="Contact"
        title="Contact & Enquiry"
        description="Request our detailed company profile, share a tender enquiry, or talk to our engineering team about an upcoming project."
      />
      <Contact />
      {/* Office location */}
      <section className="bg-paper pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="overflow-hidden rounded-2xl ring-1 ring-line">
            <iframe
              title="Rachana Construction Company — GIDC Panoli, Ankleshwar"
              src="https://www.openstreetmap.org/export/embed.html?bbox=72.960%2C21.580%2C73.080%2C21.660&layer=mapnik&marker=21.6180%2C73.0135"
              className="h-96 w-full border-0 grayscale-[40%] contrast-[1.05]"
              loading="lazy"
            />
          </div>
          <p className="mt-4 text-center text-sm text-slate-500">
            Corporate Office: Plot No. 1815, Phase-I, GIDC Panoli, Ankleshwar, Dist. Bharuch.
          </p>
        </div>
      </section>
    </>
  );
}
