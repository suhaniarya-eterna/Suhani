"use client";

import Link from 'next/link';

export function Header() {

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-headline text-xl font-bold text-foreground">
          Suhani<span className="text-primary">Arya</span>
        </Link>
      </div>
    </header>
  );
}
