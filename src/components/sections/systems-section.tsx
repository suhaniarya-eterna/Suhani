import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const coreSystems = [
  {
    num: "01",
    name: "Questonin",
    description: "A platform for building AI-driven systems that rethink learning, connection, and human growth.",
    tag: "The main system",
  },
  {
    num: "02",
    name: "Ashground",
    description: "A virtual world exploring how digital environments can mirror real human systems and behavior.",
    tag: "World system",
  },
  {
    num: "03",
    name: "Atomican",
    description: "A virtual chemistry lab making experiments interactive and accessible without physical limits.",
    tag: "Virtual lab",
  },
  {
    num: "04",
    name: "AI School",
    description: "Turning school campuses into living AI systems that adapt, guide, and grow with every student.",
    tag: "AI + education",
  },
];

const sideQuests = [
  {
    name: "Tranzoid",
    description: "AI-powered translation of full codebases between programming languages.",
  },
  {
    name: "Tether",
    description: "Track and strengthen real human relationships through intelligent AI nudges.",
  },
  {
    name: "Fionum",
    description: "A safe digital space designed for teens to explore and express mental well-being.",
  },
  {
    name: "Unity games",
    description: "Experimental games focused on behavior, interaction, and real-world skill simulation.",
  },
];

const philosophicalSystems = [
    {
        name: "Philosophical archives",
        description: "A growing collection exploring the intersection of technology, thought, and human meaning.",
    },
    {
        name: "Norsk mind",
        description: "Exploring mindset, perception, and structured thinking through cultural lenses.",
    },
    {
        name: "Italy mind",
        description: "Studying emotion, creativity, and human experience through design and philosophy.",
    },
];


export function SystemsSection() {
  return (
    <section id="systems" className="container mx-auto px-4 space-y-24">
      <div className="text-center">
        <p className="font-headline text-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">
          SYSTEMS
        </p>
        <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter leading-tight">
          Not just projects.
          <br />
          <span className="text-primary">Systems in motion.</span>
        </h2>
        <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
          Ideas. Code. Purpose — turning concepts into real, living things.
        </p>
      </div>

      <div>
        <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-8">
          CORE SYSTEMS
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
          {coreSystems.map((system) => (
            <Card key={system.name} className="bg-card/50 backdrop-blur-lg border border-border/50 h-full transition-all duration-300 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 flex flex-col">
              <CardHeader className="flex-row gap-4 items-start">
                  <span className="font-headline text-4xl text-muted-foreground">{system.num}</span>
                  <div className="flex-1">
                    <CardTitle className="font-headline text-2xl mb-2">{system.name}</CardTitle>
                    <Badge variant="secondary">{system.tag}</Badge>
                  </div>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-muted-foreground">{system.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-16 lg:gap-8">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-8">
            SIDE QUESTS
          </h3>
          <div className="space-y-6">
            {sideQuests.map((quest) => (
              <Card key={quest.name} className="bg-card/30 backdrop-blur-lg border-l-4 border-primary border-t-border/50 border-b-border/50 border-r-border/50">
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{quest.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{quest.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-8">
            PHILOSOPHICAL SYSTEMS
          </h3>
          <div className="space-y-6">
            {philosophicalSystems.map((system) => (
               <Card key={system.name} className="bg-card/30 backdrop-blur-lg border-l-4 border-chart-2 border-t-border/50 border-b-border/50 border-r-border/50">
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{system.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{system.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-primary/20 flex justify-between items-center pt-8 mt-16">
        <p className="font-headline tracking-widest uppercase text-sm text-muted-foreground">
          Always building. Always experimenting. Nothing stays static.
        </p>
        <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
      </div>
    </section>
  );
}
