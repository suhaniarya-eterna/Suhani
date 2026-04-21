import { Badge } from "@/components/ui/badge";

export function SkillsSection() {
  const skillCategories = {
    "Languages": ["TypeScript", "Python", "Rust", "Solidity"],
    "Frameworks": ["Next.js", "React", "Node.js", "Tailwind CSS"],
    "Technologies": ["Docker", "Firebase", "Vercel", "GraphQL"],
    "AI / ML": ["TensorFlow", "PyTorch", "LangChain", "Genkit"],
    "Web3": ["Ethers.js", "Hardhat", "IPFS", "The Graph"],
  };

  return (
    <section id="skills">
      <div className="text-center mb-12">
        <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">What I Build With</h2>
        <p className="text-muted-foreground mt-2 text-lg">My ever-evolving toolkit for bringing ideas to life.</p>
      </div>
      <div className="max-w-4xl mx-auto space-y-8">
        {Object.entries(skillCategories).map(([category, skills]) => (
          <div key={category}>
            <h3 className="font-headline text-xl text-primary mb-4">{category}</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="px-4 py-2 text-base transition-all duration-200 hover:bg-primary hover:text-primary-foreground hover:scale-105 cursor-default"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
