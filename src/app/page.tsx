import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsMasonrySection } from "@/components/sections/ProjectsMasonrySection";
import { CapabilitiesDarkSection } from "@/components/sections/CapabilitiesDarkSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { MonumentalFooter } from "@/components/sections/MonumentalFooter";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ProjectsMasonrySection />
      <CapabilitiesDarkSection />
      <AboutSection />
      <MonumentalFooter />
    </main>
  );
}
