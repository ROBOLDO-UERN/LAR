import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LAB_ROBOTS, Language, UI_TEXT, tr } from '../data/larData';

interface RobotsSectionProps {
  lang: Language;
}

export const RobotsSection: React.FC<RobotsSectionProps> = ({ lang }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const total = LAB_ROBOTS.length;
  const robot = LAB_ROBOTS[currentIdx];

  const goPrev = () => setCurrentIdx((i) => (i - 1 + total) % total);
  const goNext = () => setCurrentIdx((i) => (i + 1) % total);

  return (
    <section
      id="robos"
      className={`relative py-16 lg:py-24 overflow-hidden text-white bg-gradient-to-br ${robot.bgClass} transition-all duration-700 scroll-mt-24`}
    >
      {/* Dynamic Animated Ambient Color Washes */}
      <motion.div
        key={`glowA-${robot.id}`}
        aria-hidden="true"
        initial={{ opacity: 0.4, scale: 0.9 }}
        animate={{ opacity: 1, scale: [1, 1.08, 1], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className={`pointer-events-none absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full blur-3xl transition-colors duration-700 ${robot.glowAClass}`}
      />
      <motion.div
        key={`glowB-${robot.id}`}
        aria-hidden="true"
        initial={{ opacity: 0.4, scale: 0.9 }}
        animate={{ opacity: 1, scale: [1, 1.1, 1], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className={`pointer-events-none absolute -bottom-24 -right-24 w-[480px] h-[480px] rounded-full blur-3xl transition-colors duration-700 ${robot.glowBClass}`}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Top Header + Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {tr(UI_TEXT.robotsTitle, lang)}
            </h2>
            <p className="text-white/80 text-base">
              {tr(UI_TEXT.robotsSubtitle, lang)}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-display text-sm font-semibold text-white/75 me-1">
              0{currentIdx + 1} / 0{total}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous robot"
              className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white backdrop-blur-md transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next robot"
              className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white backdrop-blur-md transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Interactive Robot Showcase Slider */}
        <AnimatePresence mode="wait">
          <motion.div
            key={robot.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center"
          >
            {/* Left: Robot Real Photo */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3.6] bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
                <img
                  src={robot.image}
                  alt={tr(robot.name, lang)}
                  className={`w-full h-full ${
                    robot.isContain ? 'object-contain p-6' : 'object-cover'
                  }`}
                />
              </div>
            </div>

            {/* Right: Robot Details & Functionalities */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className={`h-1.5 w-10 rounded-full ${robot.accentBarClass}`} />
                  <span className="font-display text-xs font-bold uppercase tracking-widest text-white/85">
                    {tr(robot.countLabel, lang)}
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  {tr(robot.name, lang)}
                </h3>

                <p className="text-base sm:text-lg text-white/85 leading-relaxed">
                  {tr(robot.description, lang)}
                </p>
              </div>

              {/* 4 Functionalities Grid */}
              <div className="grid sm:grid-cols-2 gap-3.5">
                {robot.features.map((feat, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 p-4 transition-colors"
                  >
                    <h4 className="font-display text-sm font-bold text-white">
                      {tr(feat.title, lang)}
                    </h4>
                    <p className="text-xs sm:text-sm text-white/75 mt-1 leading-relaxed">
                      {tr(feat.detail, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Robot Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {LAB_ROBOTS.map((item, idx) => {
            const active = idx === currentIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`text-start rounded-2xl p-3.5 border transition-all cursor-pointer ${
                  active
                    ? 'bg-white/20 border-white/40 shadow-lg'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 opacity-75 hover:opacity-100'
                }`}
              >
                <div className="font-display text-[11px] font-semibold text-white/75">
                  {tr(item.countLabel, lang)}
                </div>
                <div className="font-display text-sm font-bold text-white mt-0.5 truncate">
                  {tr(item.name, lang)}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
