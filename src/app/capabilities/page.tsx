import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Capabilities from "@/components/sections/Capabilities";
import Certifications from "@/components/sections/Certifications";
import EquipmentGrid from "@/components/sections/EquipmentGrid";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Capabilities — Rachana Construction Co.",
  description:
    "EPC and design-build delivery, project management, equipment fleet, engineering design and safety systems — plus ISO certifications and registrations.",
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        image="/images/proj-nh31.jpg"
        breadcrumb="Capabilities"
        title="Capabilities & Credentials"
        description="EPC execution backed by in-house engineering, an owned equipment fleet, and certifications you can verify."
      />
      <Capabilities />
      <EquipmentGrid />
      <Certifications />
      <CTABand />
    </>
  );
}
