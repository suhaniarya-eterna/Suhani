import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { LabSection } from "@/components/sections/lab-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { SystemsSection } from "@/components/sections/systems-section";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
       <video autoPlay loop muted playsInline className="fixed inset-0 w-full h-full object-cover z-0">
        <source src="https://res.cloudinary.com/dfonotyfb/video/upload/v1775585556/dds3_1_rqhg7x.mp4" type="video/mp4" />
      </video>
      <div className="fixed inset-0 bg-background/90 z-10" />
      
      <main className="flex-1 relative z-20">
        <HeroSection />
        <div className="space-y-24 md:space-y-32 my-24 md:my-32">
          <LabSection />
          <SystemsSection />
          <SkillsSection />
        </div>
        <Footer />
      </main>
    </div>
  );
}
