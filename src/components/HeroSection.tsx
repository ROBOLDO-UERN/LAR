import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Language, UI_TEXT, tr } from '../data/larData';

interface HeroSectionProps {
  lang: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  return (
    <section
      id="inicio"
      className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 bg-[#F8FAFF] border-b border-slate-200/80 overflow-hidden"
    >
      {/* Animated Blue & Sunny Yellow Ambient Color Washes */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 24, 0], y: [0, 16, 0], scale: [1, 1.06, 1] }}
        transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full bg-blue-300/35 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -22, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-10 -right-24 w-[440px] h-[440px] rounded-full bg-amber-300/40 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 18, 0], y: [0, -14, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-20 left-1/3 w-[380px] h-[240px] rounded-full bg-sky-200/50 blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-sm font-medium text-[#153885]/80">
              {tr(UI_TEXT.uernHeader, lang)}
            </p>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
              {tr(UI_TEXT.heroTitleA, lang)}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#122D6B]">
                  {tr(UI_TEXT.heroTitleHighlight, lang)}
                </span>
                <span className="absolute bottom-1 inset-x-0 h-3 bg-amber-300/75 -z-0 rounded-sm" />
              </span>
              {tr(UI_TEXT.heroTitleB, lang)}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {tr(UI_TEXT.heroDesc, lang)}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#focos"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-[#153885] hover:bg-[#0f2963] shadow-lg shadow-blue-900/20 hover:-translate-y-0.5 transition-all"
              >
                <span>{tr(UI_TEXT.heroCtaFocus, lang)}</span>
                <ArrowRight className="w-4 h-4 text-[#F2B705] rtl:rotate-180" />
              </a>

              <a
                href="#equipe"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-[#122D6B] bg-[#FCD34D] hover:bg-[#FBBF24] shadow-md shadow-amber-400/25 hover:-translate-y-0.5 transition-all"
              >
                <span>{tr(UI_TEXT.heroCtaTeam, lang)}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Clean Image Only */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <img
              src="./gallery/lar-lab-team.webp"
              alt="Equipe do LAR no laboratório"
              className="w-full h-auto rounded-2xl object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
