import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  BrainCircuit,
  Compass,
  HeartHandshake,
  Cpu,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-react';
import { FOCUS_AREAS, FocusItem, Language, tr } from '../data/larData';

interface FocusSectionProps {
  lang: Language;
}

const FOCUS_ICONS: Record<FocusItem['icon'], React.FC<{ className?: string }>> = {
  bot: Bot,
  brain: BrainCircuit,
  compass: Compass,
  heart: HeartHandshake,
  cpu: Cpu,
  sparkles: Sparkles,
};

export const FocusSection: React.FC<FocusSectionProps> = ({ lang }) => {
  const [expandedId, setExpandedId] = useState<string>('social-robotics');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="focos"
      className="py-20 lg:py-28 relative bg-slate-100/60 dark:bg-[#08121c]/70 border-y border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Heading */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-700 dark:text-cyan-300 font-mono text-xs font-semibold">
            <span>02 // {lang === 'pt' ? 'NOSSOS FOCOS DE PESQUISA & INOVAÇÃO' : 'OUR RESEARCH & INNOVATION FOCUS'}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            {lang === 'pt'
              ? 'Seis frentes conectadas para criar robôs inteligentes, acessíveis e humanos'
              : 'Six connected tracks building intelligent, accessible, human-centered robotics'}
          </h2>

          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {lang === 'pt'
              ? 'Passe o cursor sobre cada card e clique para expandir como cada linha de pesquisa do LAR se transforma em protótipos reais, software livre e impacto educacional.'
              : 'Hover and click any card to explore how each LAR research pillar turns into real hardware, open software, and educational impact.'}
          </p>
        </div>

        {/* Interactive Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FOCUS_AREAS.map((focus, idx) => {
            const Icon = FOCUS_ICONS[focus.icon];
            const isExpanded = expandedId === focus.id;

            return (
              <motion.div
                key={focus.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: idx * 0.06 }}
                onMouseMove={handleMouseMove}
                style={{ '--spotlight-color': focus.glow } as Record<string, string>}
                onClick={() => setExpandedId(isExpanded ? '' : focus.id)}
                className={`spotlight-card group rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#0b1724] border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isExpanded
                    ? 'border-cyan-500/60 dark:border-cyan-400/50 shadow-xl shadow-cyan-950/10 dark:shadow-cyan-950/40 ring-1 ring-cyan-500/20'
                    : 'border-slate-200/90 dark:border-slate-800/90 hover:border-cyan-500/35 dark:hover:border-cyan-400/30 shadow-sm hover:-translate-y-1'
                }`}
              >
                <div className="relative z-10 space-y-4">
                  {/* Top Row: Icon + Badge */}
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${focus.accent} p-0.5 shadow-lg group-hover:scale-105 transition-transform`}
                    >
                      <div className="w-full h-full rounded-[14px] bg-white/95 dark:bg-slate-950/90 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-slate-900 dark:text-white" />
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-gradient-to-r ${focus.accent} text-white shadow-xs`}
                      >
                        {tr(focus.badge, lang)}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">
                        {focus.code}
                      </span>
                    </div>
                  </div>

                  {/* Title & Summary */}
                  <div className="space-y-2 pt-1">
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white leading-snug group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                      {tr(focus.title, lang)}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed">
                      {tr(focus.shortDesc, lang)}
                    </p>
                  </div>

                  {/* Expandable Deep Details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 mt-2 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {tr(focus.deepDesc, lang)}
                          </p>
                          <ul className="space-y-2">
                            {focus.highlights.map((hl, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200"
                              >
                                <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                                <span>{tr(hl, lang)}</span>
                              </li>
                            ))}
                          </ul>
                          <a
                            href={focus.zoneUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-300 hover:underline pt-1"
                          >
                            <span>{tr(focus.zoneLabel, lang)}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Footer Tags + Expand Indicator */}
                <div className="relative z-10 pt-5 mt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-end justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {focus.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span
                    className={`p-1.5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 transition-transform duration-300 shrink-0 ${
                      isExpanded ? 'rotate-180 text-cyan-500' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
