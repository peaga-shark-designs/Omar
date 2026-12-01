import React from 'react';
import { CommandPalette } from '../components/CommandPalette';
import { InteractiveCursor } from '../components/InteractiveCursor';
import { Navbar } from '../components/Navbar';
import { ScrollProgress } from '../components/ScrollProgress';
import { Footer } from '../sections/Footer';

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <ScrollProgress />
      <InteractiveCursor />
      <Navbar />
      <CommandPalette />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
