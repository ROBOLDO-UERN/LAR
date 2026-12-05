import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FOCUS_AREAS, Language, UI_TEXT, tr } from '../data/larData';

interface FocusSectionProps {
  lang: Language;
}

export const FocusSection: React.FC<FocusSectionProps> = ({ lang }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = FOCUS_AREAS.length;
  const activeFocus = FOCUS_AREAS[activeIdx];
  const isBlue = activeFocus.accent === 'blue';

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((i) => (i + 1) % total);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, total]);

  const goPrev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const goNext = () => setActiveIdx((i) => (i + 1) % total);

  return (
    <section
      id="focos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative py-16 lg:py-24 bg-white border-y border-slate-200/80 overflow-hidden scroll-mt-24"
    >
      {/* Subtle Dynamic Ambient Glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          backgroundColor: isBlue ? 'rgba(59, 130, 246, 0.14)' : 'rgba(242, 183, 5, 0.18)',
        }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          backgroundColor: isBlue ? 'rgba(242, 183, 5, 0.12)' : 'rgba(21, 56, 133, 0.12)',
        }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute -bottom-24 left-0 w-[380px] h-[380px] rounded-full blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Header + Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              {tr(UI_TEXT.focusTitle, lang)}
            </h2>
            <p className="text-slate-600 text-base">
              {tr(UI_TEXT.focusSubtitle, lang)}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="font-display text-sm font-bold text-[#153885] me-1">
              /{activeFocus.num}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous focus area"
              className="p-2.5 rounded-full border border-slate-200 bg-white hover:bg-[#153885] hover:text-white hover:border-[#153885] text-slate-700 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next focus area"
              className="p-2.5 rounded-full border border-slate-200 bg-white hover:bg-[#153885] hover:text-white hover:border-[#153885] text-slate-700 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Master-Detail Layout */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Featured Focus Spotlight */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeFocus.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: 'easeOut' }}
                className="relative h-full min-h-[380px] sm:min-h-[440px] rounded-3xl overflow-hidden shadow-xl shadow-blue-950/15 bg-slate-900 flex flex-col justify-end"
              >
                <img
                  src={activeFocus.image}
                  alt={tr(activeFocus.title, lang)}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${
                    isBlue
                      ? 'from-[#091536]/95 via-[#122D6B]/55 to-transparent'
                      : 'from-[#1e1b08]/95 via-[#122D6B]/50 to-transparent'
                  }`}
                />

                <div className="relative z-10 p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-1.5 w-10 rounded-full ${
                        isBlue ? 'bg-sky-400' : 'bg-[#F2B705]'
                      }`}
                    />
                    <span className="font-display text-xs font-bold uppercase tracking-widest text-white/85">
                      {activeFocus.num} / 0{total}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {tr(activeFocus.title, lang)}
                  </h3>

                  <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
                    {tr(activeFocus.tagline, lang)}
                  </p>

                  <p className="pt-3 border-t border-white/15 text-xs sm:text-sm font-medium text-amber-200/95">
                    {activeFocus.keywords.map((kw) => tr(kw, lang)).join(' · ')}
                  </p>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Right: 6 Interactive Selector Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {FOCUS_AREAS.map((focus, idx) => {
              const active = idx === activeIdx;
              const itemBlue = focus.accent === 'blue';

              return (
                <button
                  key={focus.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`group relative w-full text-start rounded-2xl p-3.5 border transition-all duration-200 flex items-center gap-3.5 cursor-pointer ${
                    active
                      ? 'bg-[#122D6B] border-[#122D6B] text-white shadow-lg shadow-blue-950/15 scale-[1.01]'
                      : 'bg-[#F8FAFF] border-slate-200/80 text-slate-800 hover:bg-white hover:border-blue-200 hover:shadow-md'
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="w-16 h-12 rounded-xl overflow-hidden shrink-0 bg-slate-200">
                    <img
                      src={focus.image}
                      alt={tr(focus.title, lang)}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Text */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-display text-[11px] font-bold ${
                          active
                            ? itemBlue
                              ? 'text-sky-300'
                              : 'text-[#F2B705]'
                            : 'text-[#153885]'
                        }`}
                      >
                        /{focus.num}
                      </span>
                    </div>
                    <h4
                      className={`font-display text-sm font-bold truncate ${
                        active ? 'text-white' : 'text-slate-900 group-hover:text-[#153885]'
                      }`}
                    >
                      {tr(focus.title, lang)}
                    </h4>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform rtl:rotate-180 ${
                      active
                        ? 'text-[#F2B705] translate-x-0.5'
                        : 'text-slate-400 group-hover:text-[#153885] group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
