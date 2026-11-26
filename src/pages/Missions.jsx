import React from 'react';
import { MISSIONS_DATA } from '../data/spaceData';
import { Rocket } from 'lucide-react';

export default function Missions() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div data-aos="fade-down" className="text-center mb-14">
        <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
          Spaceflight Chronicles
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
          Humanity’s Cosmic Missions
        </h1>
      </div>

      <div className="relative border-l-2 border-cyan-500/30 ml-4 sm:ml-8 space-y-10">
        {MISSIONS_DATA.map((mission, idx) => (
          <div
            key={mission.year}
            data-aos="fade-left"
            data-aos-delay={idx * 100}
            className="relative pl-8 sm:pl-10"
          >
            <span className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-cosmos-950 border-2 border-cyan-400 flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
            </span>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-display text-xl font-bold text-cyan-400">
                  {mission.year}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-indigo-500/20 text-indigo-300">
                  <Rocket className="w-3 h-3" /> {mission.status}
                </span>
              </div>
              <h2 className="text-xl font-bold text-white">{mission.title}</h2>
              <p className="text-xs text-slate-400 mt-0.5">{mission.agency}</p>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                {mission.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
