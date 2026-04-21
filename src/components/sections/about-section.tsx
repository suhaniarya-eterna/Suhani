import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function AboutSection() {
  const robotImage = PlaceHolderImages.find(p => p.id === 'mini-robot');

  return (
    <section id="about" className="max-w-4xl mx-auto">
      <Card className="bg-card/50 backdrop-blur-lg border border-primary/20 transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1">
        <div className="grid md:grid-cols-3 items-center gap-4">
            <div className="md:col-span-2">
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
            </div>
            <div className="p-6 flex justify-center items-center">
                {robotImage && (
                    <Image
                        src={robotImage.imageUrl}
                        alt="Mini Robot"
                        width={200}
                        height={200}
                        className="rounded-full object-cover aspect-square"
                        data-ai-hint={robotImage.imageHint}
                    />
                )}
            </div>
        </div>
      </Card>
    </section>
  );
}
