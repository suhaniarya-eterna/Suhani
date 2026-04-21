import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Gamepad2, Link, Bot, Cpu } from "lucide-react";

export function SideQuestsSection() {
  const quests = [
    { name: "Tranzoid", description: "UI/UX explorations.", icon: Cpu },
    { name: "Tether", description: "Decentralized API concepts.", icon: Link },
    { name: "Fionum", description: "Experiments in generative art.", icon: Bot },
    { name: "Games", description: "Indie game prototypes.", icon: Gamepad2 },
  ];

  return (
    <section id="quests">
      <div className="text-center mb-12">
        <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Side Quests</h2>
        <p className="text-muted-foreground mt-2 text-lg">Smaller experiments and creative explorations.</p>
      </div>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {quests.map((quest, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <Card className="bg-card/50 backdrop-blur-lg border border-border/50 h-full transition-all duration-300 hover:border-secondary-foreground/50 hover:bg-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xl font-medium font-headline">
                      {quest.name}
                    </CardTitle>
                    <quest.icon className="h-6 w-6 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{quest.description}</p>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden lg:flex" />
        <CarouselNext className="hidden lg:flex" />
      </Carousel>
    </section>
  );
}
