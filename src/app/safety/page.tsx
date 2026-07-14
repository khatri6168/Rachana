import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Safety from "@/components/sections/Safety";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Safety & Quality — Rachana Construction Co.",
  description:
    "Zero-harm culture, on-site quality control laboratories, engineering standards and a trained workforce on every Rachana project site.",
};

export default function SafetyPage() {
  return (
    <>
      <PageHero
        image="/images/proj-udhna.jpg"
        breadcrumb="Safety & Quality"
        title="Safety & Quality"
        description="Safety and quality are conditions of work on every Rachana site — audited daily, reported transparently."
      />
      <Safety />
      <CTABand />
    </>
  );
}
