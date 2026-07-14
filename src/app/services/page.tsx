import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Services from "@/components/sections/Services";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Core Services — Rachana Construction Co.",
  description:
    "Bridges, flyovers, highways, culverts, RCC structures, irrigation and public infrastructure — the full spectrum of civil construction services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image="/images/proj-deesa.jpg"
        breadcrumb="Services"
        title="Core Services"
        description="From landmark river bridges to the culverts nobody notices — the full spectrum of civil infrastructure, delivered with one engineering discipline."
      />
      <Services />
      <CTABand />
    </>
  );
}
