import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0">
        <source src="https://res.cloudinary.com/dfonotyfb/video/upload/v1775585556/dds3_1_rqhg7x.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/60 z-10" />
      <div className="container mx-auto px-4 text-center z-20">
        <h1 className="font-headline text-4xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-4">
          Innovating at the <br />
          <span className="relative inline-block">
            Edge of Tomorrow
            <span className="absolute -bottom-2 left-0 w-full h-1 bg-primary/80 rounded-full glow-primary" />
          </span>
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-8">
          A digital lab for a teenage founder and developer, crafting futuristic ideas and ambitious projects with code.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild className="animate-soft-pulse">
            <Link href="#projects">Explore My Work</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#contact">Get In Touch</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
