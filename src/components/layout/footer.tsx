import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  const channels = [
    { name: 'Email', href: 'mailto:suhaniarya428@gmail.com', handle: 'suhaniarya428@gmail.com' },
    { name: 'GitHub', href: 'https://github.com/suhaniarya-eterna', handle: 'github.com/suhaniarya-eterna' },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/suhani0364', handle: 'linkedin.com/in/suhani0364' },
    { name: 'Questonin', href: 'https://questonin.com', handle: 'questonin.com' },
    { name: 'Devpost', href: 'https://devpost.com/suhaniarya2604', handle: 'devpost.com/suhaniarya2604' },
  ];

  return (
    <footer id="contact" className="border-t border-border/50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Let's Connect</h2>
          <p className="text-muted-foreground mt-4 text-lg">
            If you're building something real, thinking something wild, or just want to talk about AI, games, or the universe — I'm already interested.
          </p>
          <p className="mt-4 text-primary">
            I reply when something resonates ⚡
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mt-12">
          {channels.map((channel) => (
            <Card key={channel.name} className="group bg-card/50 backdrop-blur-lg border border-border/50 transition-all duration-300 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1">
              <Link href={channel.href} target="_blank" rel="noopener noreferrer" className="block p-5 h-full">
                <div className="flex justify-between items-start">
                  <h3 className="font-headline text-xl font-medium">{channel.name}</h3>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                </div>
                <p className="text-muted-foreground truncate mt-1">{channel.handle}</p>
              </Link>
            </Card>
          ))}
        </div>

        <div className="border-t border-primary/20 flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 mt-16 md:mt-24">
            <p className="font-headline tracking-widest uppercase text-xs text-muted-foreground text-center sm:text-left">
                Built in public. Still learning. Always building.
            </p>
            <p className="text-sm text-muted-foreground text-center sm:text-right">
                Thanks for stopping by. The universe is still compiling.
            </p>
        </div>
      </div>
    </footer>
  );
}
