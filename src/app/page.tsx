import { HeroSection } from "@/components/sections/hero-section";
import { LabSection } from "@/components/sections/lab-section";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
       <video autoPlay loop muted playsInline className="fixed inset-0 w-full h-full object-cover z-0">
        <source src="https://res.cloudinary.com/dfonotyfb/video/upload/v1775585556/dds3_1_rqhg7x.mp4" type="video/mp4" />
      </video>
      <div className="fixed inset-0 bg-background/90 z-10" />
      
      <main className="flex-1 relative z-20">
        <HeroSection />
        <LabSection />
      </main>
    </div>
  );
}
