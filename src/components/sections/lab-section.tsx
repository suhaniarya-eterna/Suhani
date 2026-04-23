import { Card } from "@/components/ui/card";
import Image from "next/image";
import { Code, Rocket, Infinity as InfinityIcon, BrainCircuit } from "lucide-react";
import labHeroImage from "@/lib/Screenshot 2026-04-22 010421.png";
import { Badge } from "@/components/ui/badge";

export function LabSection() {
    const imageTags = [
        { label: "AI", style: { top: '20%', left: '35%' } },
        { label: "Systems", style: { top: '30%', right: '15%' } },
        { label: "Design", style: { top: '55%', left: '20%' } },
        { label: "Human", style: { top: '70%', right: '25%' } },
    ];

    return (
        <section id="lab" className="container mx-auto px-4 pb-16 md:pb-24">
            <Card className="bg-card/50 backdrop-blur-xl border border-primary/10 shadow-2xl shadow-primary/10 overflow-hidden">
                <div className="grid lg:grid-cols-2">
                    <div className="p-8 md:p-12 lg:p-16">
                        <p className="font-headline text-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">About Me</p>
                        <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter leading-tight">
                            This is my lab. <br />
                            <span className="text-primary">Ideas meet reality here.</span>
                        </h2>

                        <div className="text-lg text-muted-foreground mt-6 space-y-4 max-w-xl">
                            <p>
                                I'm Suhani Arya — a self-taught developer, teenage founder, and chronic builder of things that probably shouldn't exist yet.
                            </p>
                            <p>
                                I started with a question: what if technology could actually feel human? That question turned into Questonin — and from there, into a string of projects exploring the edges of AI, game design, and real human connection.
                            </p>
                            <p>
                                My work lives at the intersection of code and meaning. Whether I'm building a Unity game, designing an AI tool, or creating a space for people to feel less alone online — the goal is always the same: make something that matters to a real person.
                            </p>
                            <p>
                                I graduate in 2027. More than excited to build and see whats more to build
                            </p>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
                            <div className="p-4 rounded-lg bg-primary/5 transition-all">
                                <Code className="w-7 h-7 text-primary mb-3" />
                                <h3 className="font-headline font-bold text-xl leading-tight">Self-<br/>Taught</h3>
                                <p className="text-sm text-muted-foreground mt-1">Always<br/>Learning</p>
                            </div>
                            <div className="p-4 rounded-lg hover:bg-primary/5 transition-all">
                                <Rocket className="w-7 h-7 text-primary mb-3" />
                                <h3 className="font-headline font-bold text-xl leading-tight">10+</h3>
                                <p className="text-sm text-muted-foreground mt-1">Projects<br/>Built</p>
                            </div>
                            <div className="p-4 rounded-lg hover:bg-primary/5 transition-all">
                                <InfinityIcon className="w-7 h-7 text-primary mb-3" />
                                <h3 className="font-headline font-bold text-xl leading-tight">∞</h3>
                                <p className="text-sm text-muted-foreground mt-1">Ideas<br/>Exploring</p>
                            </div>
                            <div className="p-4 rounded-lg hover:bg-primary/5 transition-all">
                                <BrainCircuit className="w-7 h-7 text-primary mb-3" />
                                <h3 className="font-headline text-xl leading-tight">AI x<br/><span className="font-bold">Human</span></h3>
                                <p className="text-sm text-muted-foreground mt-1">My<br/>Focus</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative min-h-[400px] lg:min-h-0 w-full h-full">
                        <Image
                            src={labHeroImage}
                            alt="Digital lab environment"
                            fill
                            className="object-cover"
                            data-ai-hint="coding fantasy landscape"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent lg:bg-gradient-to-r lg:from-card lg:via-card/50 lg:to-transparent" />

                        <div className="absolute inset-0">
                            {imageTags.map(tag => (
                                <Badge key={tag.label} variant="outline" className="absolute backdrop-blur-sm bg-background/20 border-primary/20 text-foreground" style={tag.style}>
                                    {tag.label}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="relative border-t border-primary/20 flex justify-center items-center h-24">
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                         <div className="w-2 h-2 rounded-full bg-primary ring-4 ring-card" />
                    </div>
                    <div className="flex justify-center items-center gap-6 md:gap-8 font-headline tracking-widest uppercase text-sm text-muted-foreground">
                        <span>Experiment</span>
                        <div className="w-1.5 h-1.5 bg-primary/50 rounded-full" />
                        <span>Build</span>
                         <div className="w-1.5 h-1.5 bg-primary/50 rounded-full" />
                        <span>Share</span>
                    </div>
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1">
                        <div className="w-px h-8 bg-gradient-to-t from-primary/50 to-transparent"/>
                    </div>
                </div>
            </Card>
        </section>
    );
}
