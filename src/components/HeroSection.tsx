import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Users, MapPin } from 'lucide-react';
import { HERO_METRICS, Language, tr } from '../data/larData';

interface HeroSectionProps {
  lang: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  return (
    <section id="inicio" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* Soft Pastel Blue & Sunny Yellow Ambient Washes (No Grid!) */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-blue-200/45 blur-3xl" />
      <div className="pointer-events-none absolute top-16 -right-20 w-[460px] h-[460px] rounded-full bg-amber-200/50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 w-[380px] h-[240px] rounded-full bg-sky-100/70 blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Crisp, Visual & Concise */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200/80 shadow-xs text-xs font-semibold text-blue-900">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 ring-4 ring-amber-200/70" />
              <span>UERN • {lang === 'pt' ? 'Ciência da Computação — Natal/RN' : 'Computer Science — Natal/RN'}</span>
            </div>

            <div className="space-y-4">
              <img
                src="./brand/lar-wordmark-blue.png"
                alt="LAR — Laboratório de Aprendizagem Robótica"
                className="h-14 sm:h-16 w-auto object-contain"
              />

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
                {lang === 'pt' ? (
                  <>
                    Criando o futuro com{' '}
                    <span className="text-blue-700">robótica</span>,{' '}
                    <span className="relative inline-block">
                      <span className="relative z-10 text-blue-950">inteligência</span>
                      <span className="absolute bottom-1 left-0 right-0 h-3.5 bg-amber-300/85 -z-0 rounded-sm" />
                    </span>{' '}
                    e educação.
                  </>
                ) : (
                  <>
                    Shaping the future with{' '}
                    <span className="text-blue-700">robotics</span>,{' '}
                    <span className="relative inline-block">
                      <span className="relative z-10 text-blue-950">intelligence</span>
                      <span className="absolute bottom-1 left-0 right-0 h-3.5 bg-amber-300/85 -z-0 rounded-sm" />
                    </span>{' '}
                    & education.
                  </>
                )}
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {lang === 'pt'
                ? 'Um espaço vivo de pesquisa, prototipagem e inclusão tecnológica onde professores e alunos transformam ideias em ciência aberta.'
                : 'A vibrant hub for research, prototyping, and technological inclusion where professors and students turn ideas into open science.'}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#focos"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm text-white bg-blue-700 hover:bg-blue-800 shadow-lg shadow-blue-700/25 hover:-translate-y-0.5 transition-all"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{lang === 'pt' ? 'Ver Nossos Focos' : 'Explore Focus Areas'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#equipe"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm text-blue-950 bg-amber-300 hover:bg-amber-400 shadow-md shadow-amber-400/25 hover:-translate-y-0.5 transition-all"
              >
                <Users className="w-4 h-4 text-blue-950" />
                <span>{lang === 'pt' ? 'Conhecer a Equipe' : 'Meet Our Team'}</span>
              </a>
            </div>

            {/* Clean Visual Metrics Strip */}
            <div className="grid grid-cols-4 gap-2.5 pt-3">
              {HERO_METRICS.map((m) => (
                <div
                  key={m.value}
                  className="p-3 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-center"
                >
                  <div
                    className={`font-display text-xl sm:text-2xl font-bold ${
                      m.accent === 'blue' ? 'text-blue-700' : 'text-amber-500'
                    }`}
                  >
                    {m.value}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500 mt-0.5 leading-tight">
                    {tr(m.label, lang)}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Bright Visual Photo Collage + Mascot Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            <div className="grid grid-cols-12 gap-4 items-center">
              {/* Main Large Photo */}
              <div className="col-span-8 rounded-[28px] overflow-hidden bg-white p-2.5 shadow-xl shadow-blue-950/10 border border-slate-200/80">
                <div className="rounded-[20px] overflow-hidden aspect-[4/4.3] relative">
                  <img
                    src="./gallery/lar-lab-team.webp"
                    alt="Equipe LAR UERN"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2 rounded-xl bg-white/92 backdrop-blur-md flex items-center justify-between shadow-sm">
                    <span className="text-xs font-bold text-blue-950 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-500" />
                      LAR • Campus Natal
                    </span>
                    <img src="./brand/uern-logo.png" alt="UERN" className="h-4 w-auto" />
                  </div>
                </div>
              </div>

              {/* Stacked Visual Column */}
              <div className="col-span-4 space-y-4">
                {/* Cute Mascot Card */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                  className="rounded-[26px] bg-gradient-to-br from-amber-200 via-amber-100 to-white p-4 border border-amber-300/70 shadow-lg shadow-amber-500/10 flex flex-col items-center text-center"
                >
                  <img
                    src="./brand/lar-mascot-blue.png"
                    alt="Mascote LAR"
                    className="w-24 h-24 object-contain drop-shadow-xs"
                  />
                  <span className="mt-2 text-[11px] font-bold text-blue-950 bg-white/90 px-2.5 py-1 rounded-full">
                    {lang === 'pt' ? 'Ciência + Robótica' : 'Science + Robotics'}
                  </span>
                </motion.div>

                {/* Rovers Visual Card */}
                <div className="rounded-[26px] overflow-hidden bg-white p-2 border border-slate-200/80 shadow-lg shadow-blue-950/8">
                  <div className="rounded-[18px] overflow-hidden aspect-square">
                    <img
                      src="./gallery/lar-lab-rovers.webp"
                      alt="Protótipos no LAR"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="pt-2 pb-1 text-center text-[11px] font-bold text-blue-800">
                    {lang === 'pt' ? 'Protótipos & Bancada' : 'Lab Prototypes'}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
