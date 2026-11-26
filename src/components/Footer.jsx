import React from 'react';
import { Rocket } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-cosmos-900/60 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Rocket className="w-4 h-4 text-cyan-400" />
          <span className="font-display text-sm font-bold tracking-wider text-white">
            GALAXY EXPLORER
          </span>
        </div>
          <span >
              Author: Sohail Maqsood
          </span>
        <p className="text-xs text-slate-400">
          Built with React, Tailwind CSS, AOS & Framer Motion.
        </p>
      </div>
    </footer>
  );
}
