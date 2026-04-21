import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AboutSection() {
  return (
    <section id="about" className="max-w-4xl mx-auto">
      <Card className="bg-card/50 backdrop-blur-lg border border-primary/20 transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">About Me</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-muted-foreground">
            I'm a self-taught developer and teenage founder driven by a passion for building innovative technology.
            My work explores the intersection of artificial intelligence, decentralized systems, and user-centric design.
            This lab is my personal space to experiment, build, and share my journey.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
