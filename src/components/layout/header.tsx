
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Startup', href: '#startup' },
    { name: 'Projects', href: '#projects' },
    { name: 'Quests', href: '#quests' },
    { name: 'Skills', href: '#skills' },
    { name: 'Lab', href: '#lab' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-headline text-xl font-bold text-foreground">
          Nexus<span className="text-primary">Lab</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-2">
          {navItems.map((item) => (
            <Button key={item.name} variant="ghost" asChild>
              <Link href={item.href}>{item.name}</Link>
            </Button>
          ))}
        </nav>
        <Button asChild className="hidden md:inline-flex">
          <Link href="#contact">Get In Touch</Link>
        </Button>

        {/* Mobile Navigation */}
        <div className="md:hidden">
           <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
                <div className="p-6 h-full flex flex-col">
                  <Link href="/" onClick={() => setIsOpen(false)} className="font-headline text-2xl font-bold text-foreground mb-8">
                    Nexus<span className="text-primary">Lab</span>
                  </Link>
                  <nav className="flex flex-col space-y-4 flex-grow">
                    {navItems.map((item) => (
                      <Button key={item.name} variant="ghost" asChild onClick={() => setIsOpen(false)} className="justify-start text-xl h-12">
                        <Link href={item.href}>{item.name}</Link>
                      </Button>
                    ))}
                  </nav>
                  <Button asChild onClick={() => setIsOpen(false)} size="lg" className="text-lg">
                    <Link href="#contact">Get In Touch</Link>
                  </Button>
                </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
