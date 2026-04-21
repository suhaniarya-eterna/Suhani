import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Users, Zap, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function FeaturedStartupSection() {
  const features = [
    { icon: Lightbulb, text: "AI-Powered Insights" },
    { icon: Users, text: "Collaborative Learning" },
    { icon: Zap, text: "Real-time Feedback" },
    { icon: ShieldCheck, text: "Verified Knowledge" },
  ];

  return (
    <section id="startup" className="relative">
      <div className="absolute -inset-x-48 -inset-y-24 -z-10 bg-primary/5 opacity-50 rounded-full filter blur-3xl" />
      <div className="text-center mb-12">
        <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Featured Startup</h2>
        <p className="text-muted-foreground mt-2 text-lg">My core focus and most ambitious venture yet.</p>
      </div>
      <Card className="bg-card/60 backdrop-blur-xl border-2 border-primary/50 shadow-2xl shadow-primary/10 overflow-hidden">
        <div className="grid md:grid-cols-5">
          <div className="md:col-span-3 p-8 md:p-12">
            <Badge variant="outline" className="border-primary/80 text-primary mb-4">MAIN QUEST</Badge>
            <CardHeader className="p-0 mb-4">
              <CardTitle className="font-headline text-5xl tracking-tighter mb-2">Questonin</CardTitle>
              <CardDescription className="text-xl text-muted-foreground">The future of verified knowledge and collaborative learning.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <p className="mb-6">
                Questonin is a platform designed to combat misinformation by creating a decentralized network of verified information. It leverages AI to analyze sources and empowers a community of experts to build a trustworthy knowledge base for the world.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <feature.icon className="w-5 h-5 text-primary" />
                    <span>{feature.text}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </div>
          <div className="hidden md:flex md:col-span-2 bg-gradient-to-br from-primary/20 to-primary/5 items-center justify-center p-12">
            <Lightbulb className="w-48 h-48 text-primary/50 opacity-50" strokeWidth={0.5} />
          </div>
        </div>
      </Card>
    </section>
  );
}
