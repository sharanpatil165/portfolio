import { CylindricalCarousel } from "@/components/CylindricalCarousel";
import { DarkEditorialBand } from "@/components/DarkEditorialBand";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MagneticNav } from "@/components/MagneticNav";
import { ProjectGrid } from "@/components/ProjectGrid";

export default function Home() {
  return (
    <>
      <MagneticNav />
      <main id="top" className="flex-1">
        <Hero />
        <ProjectGrid />
        <CylindricalCarousel />
        <DarkEditorialBand />
      </main>
      <Footer />
    </>
  );
}
