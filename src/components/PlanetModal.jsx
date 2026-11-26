import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Thermometer, Orbit, Moon, Sun, CheckCircle2 } from 'lucide-react';

export default function PlanetModal({ planet, onClose }) {
  return (
    <AnimatePresence>
      {planet && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel max-w-xl w-full rounded-2xl p-6 sm:p-8 relative border border-white/15 shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-5 mb-6">
              <div
                className={`w-20 h-20 rounded-full bg-gradient-to-br ${planet.gradient} shadow-lg shrink-0`}
              />
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                  {planet.category}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {planet.name}
                </h3>
                <p className="text-sm text-slate-400">{planet.tagline}</p>
              </div>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              {planet.description}
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                  <Sun className="w-3.5 h-3.5 text-amber-400" /> Distance from Sun
                </div>
                <p className="text-sm font-semibold text-white">{planet.distanceFromSun}</p>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                  <Orbit className="w-3.5 h-3.5 text-cyan-400" /> Orbital Period
                </div>
                <p className="text-sm font-semibold text-white">{planet.orbitalPeriod}</p>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                  <Thermometer className="w-3.5 h-3.5 text-rose-400" /> Temperature
                </div>
                <p className="text-sm font-semibold text-white">{planet.surfaceTemp}</p>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                  <Moon className="w-3.5 h-3.5 text-purple-400" /> Known Moons
                </div>
                <p className="text-sm font-semibold text-white">{planet.moons}</p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                Key Scientific Highlights
              </h4>
              <ul className="space-y-2">
                {planet.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
