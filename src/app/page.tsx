import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { FeaturedStartupSection } from "@/components/sections/featured-startup-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SideQuestsSection } from "@/components/sections/side-quests-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ConceptLabSection } from "@/components/sections/concept-lab-section";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <div className="space-y-32 md:space-y-48 py-24 md:py-32 container mx-auto px-4">
          <AboutSection />
          <FeaturedStartupSection />
          <ProjectsSection />
          <SideQuestsSection />
          <SkillsSection />
          <ConceptLabSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
