
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const socialLinks = [
    { name: 'GitHub', icon: Github, href: 'https://github.com' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
    { name: 'Email', icon: Mail, href: 'mailto:hello@example.com' },
  ];

  return (
    <footer id="contact" className="border-t border-border/50 py-12">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-headline text-3xl font-bold mb-4">Get In Touch</h2>
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of an ambitious vision.
        </p>
        <div className="flex justify-center space-x-4 mb-8">
          {socialLinks.map((link) => (
            <Button key={link.name} variant="outline" size="icon" asChild>
              <Link href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
                <link.icon className="h-5 w-5" />
              </Link>
            </Button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground min-h-[1.25rem]">
          {year && `© ${year} Suhani Arya. All Rights Reserved.`}
        </p>
      </div>
    </footer>
  );
}
