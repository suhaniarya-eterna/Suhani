import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function ProjectsSection() {
  const projects = [
    {
      name: 'Ashground',
      description: 'A decentralized social platform for creators.',
      image: PlaceHolderImages.find(p => p.id === 'ashground'),
    },
    {
      name: 'Atomican',
      description: 'An open-source framework for building modular AI.',
      image: PlaceHolderImages.find(p => p.id === 'atomican'),
    },
    {
      name: 'AI School',
      description: 'An interactive learning platform for AI enthusiasts.',
      image: PlaceHolderImages.find(p => p.id === 'ai-school'),
    },
  ];

  return (
    <section id="projects">
      <div className="text-center mb-12">
        <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Core Projects</h2>
        <p className="text-muted-foreground mt-2 text-lg">A selection of my key software development work.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <Card
            key={index}
            className="group bg-card/50 backdrop-blur-lg border border-border/50 overflow-hidden transition-all duration-300 hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-2"
          >
            {project.image && (
              <div className="overflow-hidden aspect-video">
                <Image
                  src={project.image.imageUrl}
                  alt={project.name}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={project.image.imageHint}
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{project.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{project.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
