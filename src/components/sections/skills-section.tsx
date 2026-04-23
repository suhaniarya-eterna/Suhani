import { Badge } from "@/components/ui/badge";

export function SkillsSection() {
  const skillCategories = {
    "Languages": ["Python", "C#"],
    "Development": ["Unity Game Development", "Mobile App Development", "Backend Integration", "API Integration"],
    "Tools": ["Git", "GitHub", "Supabase", "Linux"],
    "AI & Exploration": ["OpenAI API", "Prompt Engineering", "AI Model Integration", "Client-Side AI Experiments"],
    "Platforms & Deploy": ["Vercel", "Web", "Android"],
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
