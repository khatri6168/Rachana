import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Projects from "@/components/sections/Projects";
import OngoingProjects from "@/components/sections/OngoingProjects";
import TrackRecord from "@/components/sections/TrackRecord";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Featured Projects — Rachana Construction Co.",
  description:
    "Bridges, flyovers, railway over-bridges and public infrastructure delivered for R&B, NHAI, AUDA, AMC, GIDC and other government clients.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        image="/images/proj-ghadkhol.jpg"
        breadcrumb="Projects"
        title="Featured Projects"
        description="Landmark bridges, flyovers and elevated corridors delivered for government authorities across India — from Gujarat and Rajasthan to Bihar and West Bengal."
      />
      <Projects
        heading={{
          eyebrow: "Project Portfolio",
          title: "Every Project, Engineered for Generations",
          description:
            "Name, client, value, span and completion year — a transparent record of the work we are most proud of.",
        }}
      />
      <OngoingProjects />
      <TrackRecord />
      <CTABand />
    </>
  );
}
