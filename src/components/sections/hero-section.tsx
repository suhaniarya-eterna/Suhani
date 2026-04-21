import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 md:w-72 md:h-72 bg-accent/10 rounded-full filter blur-3xl animate-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 md:w-72 md:h-72 bg-primary/10 rounded-full filter blur-3xl animate-blob" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-secondary/10 rounded-full filter blur-2xl animate-blob" style={{ animationDelay: '4s' }} />
      </div>

      <div className="container mx-auto px-4 text-center z-10">
        <h1 className="font-headline text-4xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-4">
          Innovating at the <br />
          <span className="relative inline-block">
            Edge of Tomorrow
            <span className="absolute -bottom-2 left-0 w-full h-1 bg-primary/80 rounded-full glow-primary" />
          </span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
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
