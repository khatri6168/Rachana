import HeroCinematic from "@/components/home/HeroCinematic";
import ClientsStrip from "@/components/home/ClientsStrip";
import PanIndiaBand from "@/components/home/PanIndiaBand";
import WhoWeAre from "@/components/home/WhoWeAre";
import BuildStory from "@/components/home/BuildStory";
import TrustBand from "@/components/home/TrustBand";
import ProjectsShowcase from "@/components/home/ProjectsShowcase";
import ServicesReveal from "@/components/home/ServicesReveal";
import GalleryReveal from "@/components/home/GalleryReveal";
import CTABand from "@/components/sections/CTABand";

export default function Home() {
  return (
    <>
      <HeroCinematic />
      <ClientsStrip />
      <WhoWeAre />
      <PanIndiaBand />
      <BuildStory />
      <TrustBand />
      <ProjectsShowcase />
      <ServicesReveal />
      <GalleryReveal />
      <CTABand />
    </>
  );
}
