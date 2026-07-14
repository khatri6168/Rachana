import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import About from "@/components/sections/About";
import FounderTribute from "@/components/sections/FounderTribute";
import Timeline from "@/components/sections/Timeline";
import Leadership from "@/components/sections/Leadership";
import Clients from "@/components/sections/Clients";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "About Us — Rachana Construction Co.",
  description:
    "Established in 1978 by Late Shri Ishwarbhai Shivaramdas Patel, Rachana Construction Company is an AA-Class, Special Category-I contractor with 100+ bridges delivered across India.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="/images/hero-brochure-day.jpg"
        breadcrumb="About Us"
        title="About the Company"
        description="Established in 1978, built on engineering discipline — the story, strengths and people behind Rachana Construction Company."
      />
      <About />
      <FounderTribute />
      <Timeline />
      <Leadership />
      <Clients />
      <CTABand />
    </>
  );
}
