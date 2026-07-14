import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Sustainability from "@/components/sections/Sustainability";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Sustainability — Rachana Construction Co.",
  description:
    "Material efficiency, water and dust management, community impact and green site practices — building infrastructure that respects its surroundings.",
};

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        image="/images/proj-dehgam.jpg"
        breadcrumb="Sustainability"
        title="Sustainability"
        description="We build for the long term — minimising what we take from the environment and maximising what we give back to communities."
      />
      <Sustainability />
      <CTABand />
    </>
  );
}
