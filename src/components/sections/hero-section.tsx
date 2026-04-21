import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0">
        <source src="https://res.cloudinary.com/dfonotyfb/video/upload/v1775585556/dds3_1_rqhg7x.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-background/70 z-10" />
      
      <div className="container mx-auto px-4 z-20 relative w-full h-full flex flex-col justify-center text-center md:text-left">
          <div className="grid md:grid-cols-2 items-center gap-x-8 gap-y-12 w-full max-w-7xl mx-auto">
              <div className="flex flex-col items-center md:items-start">
                  <p className="font-headline text-base uppercase tracking-[0.2em] text-muted-foreground mb-4">Hey, I'm</p>
                  <h1 className="font-headline text-8xl lg:text-9xl font-bold tracking-tighter leading-none -ml-1">
                      <span className="block text-foreground">Suhani</span>
                      <span className="block text-primary">Arya</span>
                  </h1>
                  <div className="mt-12 flex items-center gap-4">
                      <Button asChild size="lg" className="group">
                          <Link href="#projects">
                          Explore My Work
                          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                          </Link>
                      </Button>
                      <Button asChild variant="outline" size="lg">
                          <Link href="#about">About Me</Link>
                      </Button>
                  </div>
              </div>

              <div className="md:pt-20 justify-self-center md:justify-self-start">
                  <div className="p-8 rounded-lg bg-card/30 backdrop-blur-lg border border-primary/20 max-w-md">
                      <p className="text-2xl lg:text-3xl font-light text-foreground/90 leading-relaxed text-left">
                          a little <span className="text-primary/90 font-medium">chaos</span>,
                          a lot of <span className="text-primary/90 font-medium">building</span>,
                          trying to make
                          AI more <span className="font-medium">human.</span>
                      </p>
                  </div>
              </div>
          </div>
          
          <div className="absolute left-1/2 bottom-8 -translate-x-1/2 text-muted-foreground hidden md:block">
            <div className="w-6 h-10 border-2 border-muted-foreground/50 rounded-full flex justify-center items-start p-1 opacity-75">
                <div className="w-1 h-2 rounded-full bg-muted-foreground/50 animate-bounce mt-1"></div>
            </div>
          </div>
      </div>
    </section>
  );
}
