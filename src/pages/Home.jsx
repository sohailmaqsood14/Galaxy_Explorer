import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import PlanetModal from '../components/PlanetModal';
import { PLANETS_DATA, GALAXIES_DATA, MISSIONS_DATA } from '../data/spaceData';
import { ArrowUpRight, Sparkles, Compass } from 'lucide-react';

export default function Home() {
  const [selectedPlanet, setSelectedPlanet] = useState(null);

  return (
    <div>
      <HeroSection />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div
          data-aos="fade-up"
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Solar Neighborhood
            </span>
            <h2 className="font-display text-3xl font-bold text-white mt-1">
              Featured Planets
            </h2>
          </div>
          <Link
            to="/planets"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300"
          >
            View All 8 Planets <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLANETS_DATA.slice(0, 4).map((planet, idx) => (
            <div
              key={planet.id}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              onClick={() => setSelectedPlanet(planet)}
              className="glass-panel rounded-2xl p-6 cursor-pointer group hover:-translate-y-1.5 hover:border-cyan-400/40 transition-all duration-300"
            >
              <div
                className={`w-16 h-16 rounded-full bg-gradient-to-br ${planet.gradient} mb-5 group-hover:scale-110 transition-transform shadow-lg`}
              />
              <span className="text-[11px] uppercase tracking-wider text-slate-400">
                {planet.category}
              </span>
              <h3 className="font-display text-xl font-bold text-white mt-0.5">
                {planet.name}
              </h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                {planet.description}
              </p>
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-cyan-300">
                <span>{planet.distanceFromSun}</span>
                <span className="font-medium group-hover:translate-x-0.5 transition">
                  Inspect →
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div data-aos="fade-up" className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-purple-400">
            Beyond the Solar System
          </span>
          <h2 className="font-display text-3xl font-bold text-white mt-1">
            Deep-Sky Galaxies
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {GALAXIES_DATA.slice(0, 2).map((galaxy, idx) => (
            <div
              key={galaxy.id}
              data-aos="zoom-in-up"
              data-aos-delay={idx * 120}
              className={`glass-panel rounded-2xl p-7 bg-gradient-to-br ${galaxy.color} border border-white/10`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 rounded-full text-xs bg-white/10 text-slate-200">
                  {galaxy.type}
                </span>
                <Sparkles className="w-5 h-5 text-purple-300" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                {galaxy.name}
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                {galaxy.summary}
              </p>
              <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-white/10 text-xs">
                <div>
                  <span className="text-slate-400 block">Distance</span>
                  <span className="text-white font-semibold">{galaxy.distance}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Estimated Stars</span>
                  <span className="text-white font-semibold">{galaxy.stars}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div data-aos="fade-up" className="mb-10 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
              Humanity in Orbit
            </span>
            <h2 className="font-display text-3xl font-bold text-white mt-1">
              Milestone Missions
            </h2>
          </div>
          <Link
            to="/missions"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-300 hover:text-white"
          >
            Full Timeline <Compass className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MISSIONS_DATA.map((mission, idx) => (
            <div
              key={mission.year}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className="glass-panel rounded-2xl p-5 border-l-2 border-l-cyan-400"
            >
              <span className="font-display text-lg font-bold text-cyan-400">
                {mission.year}
              </span>
              <h3 className="font-semibold text-white mt-1">{mission.title}</h3>
              <p className="text-xs text-slate-400 mt-1">{mission.agency}</p>
              <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                {mission.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <PlanetModal planet={selectedPlanet} onClose={() => setSelectedPlanet(null)} />
    </div>
  );
}
