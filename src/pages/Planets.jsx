import React, { useState } from 'react';
import { PLANETS_DATA } from '../data/spaceData';
import PlanetModal from '../components/PlanetModal';
import { Search } from 'lucide-react';

const CATEGORIES = ['All', 'Terrestrial', 'Gas Giant', 'Ice Giant'];

export default function Planets() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedPlanet, setSelectedPlanet] = useState(null);

  const filtered = PLANETS_DATA.filter((p) => {
    const matchesCat = category === 'All' || p.category === category;
    const matchesQuery =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div data-aos="fade-down" className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
          Interactive Catalog
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
          Planets of the Solar System
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mt-3">
          Filter by planetary classification or click any world to inspect orbital telemetry and atmospheric conditions.
        </p>
      </div>

      <div
        data-aos="fade-up"
        className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10"
      >
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                category === cat
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25'
                  : 'glass-panel text-slate-300 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search planet..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-panel text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((planet, idx) => (
          <div
            key={planet.id}
            data-aos="fade-up"
            data-aos-delay={idx * 70}
            onClick={() => setSelectedPlanet(planet)}
            className="glass-panel rounded-2xl p-6 cursor-pointer group hover:-translate-y-2 hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-br ${planet.gradient} group-hover:scale-110 transition-transform shadow-lg`}
                />
                <span className="px-2.5 py-1 rounded-md text-[11px] bg-white/5 text-slate-300">
                  {planet.moons} Moons
                </span>
              </div>

              <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                {planet.category}
              </span>
              <h2 className="font-display text-xl font-bold text-white mt-0.5">
                {planet.name}
              </h2>
              <p className="text-xs text-slate-400 mt-1">{planet.tagline}</p>
              <p className="text-xs text-slate-300 mt-3 line-clamp-3 leading-relaxed">
                {planet.description}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-slate-400">{planet.orbitalPeriod}</span>
              <span className="text-cyan-400 font-semibold">Details →</span>
            </div>
          </div>
        ))}
      </div>

      <PlanetModal planet={selectedPlanet} onClose={() => setSelectedPlanet(null)} />
    </div>
  );
}
