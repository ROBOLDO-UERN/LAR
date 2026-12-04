import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Github,
  Users,
  Cpu,
  Volume2,
  Smile,
  Lightbulb,
  Heart,
  Compass,
  Camera,
} from 'lucide-react';
import { HERO_STATS, Language, tr } from '../data/larData';

interface HeroSectionProps {
  lang: Language;
  isDark: boolean;
}

type RobotMood = 'happy' | 'curious' | 'thinking' | 'empathy';

const MOOD_CONFIG: Record<
  RobotMood,
  {
    label: { pt: string; en: string };
    quote: { pt: string; en: string };
    color: string;
    glow: string;
    icon: React.FC<{ className?: string }>;
  }
> = {
  happy: {
    label: { pt: 'Alegre', en: 'Joyful' },
    quote: {
      pt: '“Olá! Eu sou o Roboldo, robô social do LAR/UERN! Vamos aprender brincando?”',
      en: '“Hi! I am Roboldo, the social robot built at LAR/UERN! Ready to learn together?”',
    },
    color: '#22d3ee',
    glow: 'from-cyan-500/25 via-teal-500/10 to-transparent',
    icon: Smile,
  },
  curious: {
    label: { pt: 'Explorador', en: 'Explorer' },
    quote: {
      pt: '“Sensores LiDAR, visão computacional e SLAM ativos — mapeando o campus da UERN!”',
      en: '“LiDAR sensors, computer vision, and SLAM online — mapping the UERN campus!”',
    },
    color: '#34d399',
    glow: 'from-emerald-500/25 via-cyan-500/10 to-transparent',
    icon: Compass,
  },
  thinking: {
    label: { pt: 'Pesquisando', en: 'Thinking' },
    quote: {
      pt: '“Processando IA local e voz neural Piper TTS offline para responder sua pergunta...”',
      en: '“Running local AI and offline Piper TTS neural speech to answer your question...”',
    },
    color: '#a78bfa',
    glow: 'from-violet-500/25 via-indigo-500/10 to-transparent',
    icon: Lightbulb,
  },
  empathy: {
    label: { pt: 'Inclusivo', en: 'Inclusive' },
    quote: {
      pt: '“Modo CAA/TEA ativado: comunicação acessível, acolhedora e no ritmo de cada criança.”',
      en: '“AAC/ASD mode active: accessible, gentle communication tailored to every child.”',
    },
    color: '#fbbf24',
    glow: 'from-amber-500/25 via-orange-500/10 to-transparent',
    icon: Heart,
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, isDark }) => {
  const [mood, setMood] = useState<RobotMood>('happy');
  const [viewMode, setViewMode] = useState<'interactive' | 'photo'>('interactive');

  const activeMood = MOOD_CONFIG[mood];

  return (
    <section id="inicio" className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[900px] h-[480px] rounded-full bg-gradient-to-b from-cyan-500/15 via-teal-500/10 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute top-48 -right-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Institutional Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-400/10 border border-cyan-600/20 dark:border-cyan-400/25 text-cyan-800 dark:text-cyan-300 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
              </span>
              <span className="font-mono font-semibold">LAR • DCC / UERN</span>
              <span className="opacity-40">•</span>
              <span>
                {lang === 'pt' ? 'Campus Avançado de Natal — RN' : 'Natal Campus — Rio Grande do Norte, Brazil'}
              </span>
            </div>

            {/* Wordmark + Headline */}
            <div className="space-y-4">
              <img
                src={isDark ? './brand/lar-wordmark-dark.png' : './brand/lar-wordmark.png'}
                alt="LAR — Laboratório de Aprendizagem Robótica"
                className="h-14 sm:h-16 w-auto object-contain"
              />
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                {lang === 'pt' ? (
                  <>
                    Ciência,{' '}
                    <span className="bg-gradient-to-r from-cyan-600 via-teal-500 to-indigo-500 dark:from-cyan-300 dark:via-teal-300 dark:to-sky-400 bg-clip-text text-transparent">
                      Robótica Social
                    </span>{' '}
                    e IA que transformam a educação.
                  </>
                ) : (
                  <>
                    Science,{' '}
                    <span className="bg-gradient-to-r from-cyan-600 via-teal-500 to-indigo-500 dark:from-cyan-300 dark:via-teal-300 dark:to-sky-400 bg-clip-text text-transparent">
                      Social Robotics
                    </span>{' '}
                    & AI transforming education.
                  </>
                )}
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300/90 max-w-2xl leading-relaxed">
              {lang === 'pt'
                ? 'No Laboratório de Aprendizagem Robótica (LAR) da UERN, unimos professores e estudantes para criar robôs sociais afetivos como o Roboldo, sistemas autônomos, visão computacional e tecnologias assistivas abertas com impacto real na sociedade.'
                : 'At UERN’s Learning and Robotics Laboratory (LAR), faculty and student researchers unite to build affective social robots like Roboldo, autonomous systems, computer vision, and open assistive technologies with real-world impact.'}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#focos"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 shadow-lg shadow-cyan-600/25 hover:shadow-cyan-500/35 hover:-translate-y-0.5 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>{lang === 'pt' ? 'Explorar Nossos Focos' : 'Explore Research Focus'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#equipe"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-slate-800 dark:text-slate-100 bg-white/90 dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-sm hover:-translate-y-0.5 transition-all"
              >
                <Users className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>{lang === 'pt' ? 'Conhecer a Equipe' : 'Meet the Team'}</span>
              </a>

              <a
                href="https://github.com/ROBOLDO-UERN"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-mono text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>github.com/ROBOLDO-UERN</span>
              </a>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {HERO_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.value}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + idx * 0.08 }}
                  className="p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/90 backdrop-blur-sm"
                >
                  <div className="font-display text-2xl font-bold bg-gradient-to-r from-cyan-600 to-teal-500 dark:from-cyan-300 dark:to-teal-300 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                    {tr(stat.label, lang)}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    {tr(stat.detail, lang)}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Reactive Lab Console */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl bg-white/90 dark:bg-[#091420]/90 border border-slate-200/90 dark:border-cyan-500/20 shadow-2xl shadow-cyan-950/10 dark:shadow-cyan-950/40 backdrop-blur-xl overflow-hidden">
              {/* Top Console Bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-950/50">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    roboldo-ihr-live • LAR
                  </span>
                </div>

                <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 text-[11px] font-medium">
                  <button
                    onClick={() => setViewMode('interactive')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                      viewMode === 'interactive'
                        ? 'bg-white dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Cpu className="w-3 h-3" />
                    <span>{lang === 'pt' ? 'Reativo' : 'Reactive'}</span>
                  </button>
                  <button
                    onClick={() => setViewMode('photo')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                      viewMode === 'photo'
                        ? 'bg-white dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Camera className="w-3 h-3" />
                    <span>{lang === 'pt' ? 'No Lab' : 'In Lab'}</span>
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {viewMode === 'interactive' ? (
                  <motion.div
                    key="interactive"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-6 space-y-5 relative"
                  >
                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${activeMood.glow} transition-all duration-500`}
                    />

                    {/* Interactive Robot HMI Screen */}
                    <div className="relative mx-auto max-w-[290px] aspect-[4/3] rounded-2xl bg-[#050b12] border-2 border-slate-700/80 dark:border-cyan-400/30 shadow-inner flex flex-col items-center justify-center p-4 overflow-hidden">
                      <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-slate-400">
                        <span>HMI • NEXTION/DWIN</span>
                        <span className="flex items-center gap-1 text-emerald-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          ONLINE
                        </span>
                      </div>

                      {/* Expressive Eyes SVG */}
                      <motion.svg
                        key={mood}
                        initial={{ scale: 0.9, opacity: 0.7 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                        viewBox="0 0 220 110"
                        className="w-48 h-24 mt-2"
                      >
                        {mood === 'happy' && (
                          <>
                            <path
                              d="M 38 56 Q 62 26 86 56"
                              fill="none"
                              stroke={activeMood.color}
                              strokeWidth="10"
                              strokeLinecap="round"
                            />
                            <path
                              d="M 134 56 Q 158 26 182 56"
                              fill="none"
                              stroke={activeMood.color}
                              strokeWidth="10"
                              strokeLinecap="round"
                            />
                            <path
                              d="M 82 80 Q 110 100 138 80"
                              fill="none"
                              stroke={activeMood.color}
                              strokeWidth="7"
                              strokeLinecap="round"
                            />
                          </>
                        )}
                        {mood === 'curious' && (
                          <>
                            <rect x="40" y="28" width="42" height="36" rx="14" fill={activeMood.color} />
                            <rect x="138" y="22" width="44" height="44" rx="16" fill={activeMood.color} />
                            <circle cx="55" cy="40" r="5" fill="#050b12" />
                            <circle cx="154" cy="38" r="6" fill="#050b12" />
                            <rect x="92" y="80" width="36" height="8" rx="4" fill={activeMood.color} />
                          </>
                        )}
                        {mood === 'thinking' && (
                          <>
                            <line
                              x1="38"
                              y1="30"
                              x2="84"
                              y2="38"
                              stroke={activeMood.color}
                              strokeWidth="6"
                              strokeLinecap="round"
                            />
                            <rect x="42" y="42" width="40" height="24" rx="10" fill={activeMood.color} />
                            <rect x="138" y="34" width="40" height="32" rx="12" fill={activeMood.color} />
                            <path
                              d="M 90 84 Q 105 76 126 84"
                              fill="none"
                              stroke={activeMood.color}
                              strokeWidth="6"
                              strokeLinecap="round"
                            />
                          </>
                        )}
                        {mood === 'empathy' && (
                          <>
                            <circle cx="62" cy="46" r="20" fill={activeMood.color} />
                            <circle cx="158" cy="46" r="20" fill={activeMood.color} />
                            <circle cx="56" cy="40" r="5" fill="#ffffff" />
                            <circle cx="152" cy="40" r="5" fill="#ffffff" />
                            <path
                              d="M 88 78 Q 110 94 132 78"
                              fill="none"
                              stroke={activeMood.color}
                              strokeWidth="6.5"
                              strokeLinecap="round"
                            />
                          </>
                        )}
                      </motion.svg>

                      {/* Animated Neural Voice Waveform */}
                      <div className="flex items-center gap-1 mt-1 h-4">
                        <Volume2 className="w-3.5 h-3.5 mr-1" style={{ color: activeMood.color }} />
                        {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.45, 0.75, 0.35].map((h, idx) => (
                          <motion.span
                            key={idx}
                            animate={{ scaleY: [0.35, h, 0.4] }}
                            transition={{
                              repeat: Infinity,
                              duration: 0.9 + idx * 0.08,
                              ease: 'easeInOut',
                            }}
                            style={{ backgroundColor: activeMood.color }}
                            className="w-1 h-3.5 rounded-full origin-center opacity-85"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Speech Bubble */}
                    <motion.div
                      key={mood + lang}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="relative p-3.5 rounded-2xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed text-center"
                    >
                      {tr(activeMood.quote, lang)}
                    </motion.div>

                    {/* Mood Selector Buttons */}
                    <div className="space-y-2 relative z-10">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 text-center">
                        {lang === 'pt'
                          ? 'Teste a expressividade afetiva do Roboldo:'
                          : 'Test Roboldo’s affective states:'}
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {(Object.keys(MOOD_CONFIG) as RobotMood[]).map((key) => {
                          const item = MOOD_CONFIG[key];
                          const Icon = item.icon;
                          const selected = mood === key;
                          return (
                            <button
                              key={key}
                              onClick={() => setMood(key)}
                              className={`flex flex-col items-center gap-1 py-2 px-2 rounded-xl border text-[11px] font-medium transition-all cursor-pointer ${
                                selected
                                  ? 'bg-cyan-500/10 dark:bg-slate-800/90 border-cyan-500/50 text-slate-900 dark:text-white shadow-sm -translate-y-0.5'
                                  : 'bg-white/60 dark:bg-slate-900/40 border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                              <span>{tr(item.label, lang)}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="photo"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 space-y-3"
                  >
                    <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-slate-200 dark:border-slate-800">
                      <img
                        src="./gallery/lar-lab-team.webp"
                        alt="Equipe do LAR UERN"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between px-1">
                      <div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                          {lang === 'pt' ? 'Laboratório LAR • UERN Natal' : 'LAR Lab • UERN Natal'}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {lang === 'pt'
                            ? 'Professores, pesquisadores e protótipos robóticos'
                            : 'Faculty, student researchers, and robotic prototypes'}
                        </div>
                      </div>
                      <img
                        src={isDark ? './brand/uern-logo-dark.png' : './brand/uern-logo.png'}
                        alt="UERN"
                        className="h-6 w-auto opacity-85"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
