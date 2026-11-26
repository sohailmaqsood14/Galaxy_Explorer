import React from 'react';
import { GALAXIES_DATA } from '../data/spaceData';
import { Sparkles, Disc } from 'lucide-react';

export default function Galaxies() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div data-aos="fade-down" className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs font-semibold uppercase tracking-widest text-purple-400">
          Deep Universe Catalog
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
          Galaxies Across Space-Time
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mt-3">
          Vast island universes bound by gravity, containing hundreds of billions of stars, nebulae, and supermassive black holes.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {GALAXIES_DATA.map((galaxy, idx) => (
          <div
            key={galaxy.id}
            data-aos="fade-up"
            data-aos-delay={idx * 100}
            className={`glass-panel rounded-3xl p-8 bg-gradient-to-br ${galaxy.color} border border-white/10 hover:border-purple-400/40 transition`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-purple-200">
                <Disc className="w-3.5 h-3.5" /> {galaxy.type}
              </span>
              <Sparkles className="w-5 h-5 text-cyan-300" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {galaxy.name}
            </h2>
            <p className="text-sm text-slate-200 mt-3 leading-relaxed">
              {galaxy.summary}
            </p>

            <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-white/10 text-xs">
              <div>
                <span className="text-slate-400 block">Distance</span>
                <span className="text-white font-semibold mt-0.5 block">{galaxy.distance}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Stars</span>
                <span className="text-white font-semibold mt-0.5 block">{galaxy.stars}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Diameter</span>
                <span className="text-white font-semibold mt-0.5 block">{galaxy.diameter}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
