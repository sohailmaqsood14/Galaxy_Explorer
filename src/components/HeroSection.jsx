import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Orbit, ArrowRight, Telescope } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-xs font-medium text-cyan-300 border border-cyan-400/20">
            <Telescope className="w-4 h-4 text-cyan-400" />
            Interactive Deep-Space Discovery Portal
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
            Explore the{' '}
            <span className="text-gradient">Infinite Wonders</span>{' '}
            of Our Cosmos
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Journey across terrestrial worlds, swirling gas giants, distant spiral galaxies, and humanity’s boldest space missions—powered by interactive data and smooth orbital animations.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/planets"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 hover:scale-[1.02] transition"
            >
              <Compass className="w-4 h-4" />
              Explore Planets
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/galaxies"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm glass-panel text-slate-200 hover:bg-white/10 transition"
            >
              <Orbit className="w-4 h-4 text-purple-400" />
              Deep Galaxies
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg">
            <div>
              <p className="font-display text-2xl font-bold text-white">8</p>
              <p className="text-xs text-slate-400">Major Planets</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-cyan-400">2T+</p>
              <p className="text-xs text-slate-400">Observable Galaxies</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-purple-400">13.8B</p>
              <p className="text-xs text-slate-400">Cosmic Age (Yrs)</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-cyan-400/30"
            >
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_15px_#22d3ee]" />
            </motion.div>

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-10 rounded-full border border-indigo-400/30"
            >
              <span className="absolute top-1/2 -right-2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-purple-400 shadow-[0_0_15px_#c084fc]" />
            </motion.div>

            <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-gradient-to-br from-cyan-300 via-indigo-600 to-purple-950 shadow-[0_0_70px_rgba(34,211,238,0.35)] animate-float flex items-center justify-center">
              <div className="w-[140%] h-8 border-2 border-cyan-200/40 rounded-full -rotate-12 pointer-events-none" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
