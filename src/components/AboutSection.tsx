import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Microscope,
  Accessibility,
  GraduationCap,
  Code2,
  MapPin,
  X,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ABOUT_PILLARS, GALLERY_PHOTOS, Language, tr } from '../data/larData';

interface AboutSectionProps {
  lang: Language;
  isDark: boolean;
}

const PILLAR_ICONS = {
  microscope: Microscope,
  accessibility: Accessibility,
  graduation: GraduationCap,
  code: Code2,
};

export const AboutSection: React.FC<AboutSectionProps> = ({ lang, isDark }) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openPhoto = lightboxIdx !== null ? GALLERY_PHOTOS[lightboxIdx] : null;

  return (
    <section id="sobre" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header + Institutional Card */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/25 text-teal-700 dark:text-teal-300 font-mono text-xs font-semibold">
              <span>01 // {lang === 'pt' ? 'SOBRE O LABORATÓRIO' : 'ABOUT THE LAB'}</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              {lang === 'pt'
                ? 'Onde a pesquisa acadêmica ganha corpo, voz e propósito social'
                : 'Where academic research gains body, voice, and social purpose'}
            </h2>

            <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed text-base">
              <p>
                {lang === 'pt' ? (
                  <>
                    Institucionalizado em <strong>2019</strong> no Departamento de Ciência da Computação (DCC) do{' '}
                    <strong>Campus Avançado de Natal</strong> da{' '}
                    <strong>Universidade do Estado do Rio Grande do Norte (UERN)</strong>, o{' '}
                    <strong>Laboratório de Aprendizagem Robótica (LAR)</strong> nasceu com a missão de democratizar a
                    robótica, a inteligência computacional e a inovação aberta no Rio Grande do Norte.
                  </>
                ) : (
                  <>
                    Established in <strong>2019</strong> within the Department of Computer Science (DCC) at the{' '}
                    <strong>Natal Campus</strong> of the{' '}
                    <strong>State University of Rio Grande do Norte (UERN)</strong>, the{' '}
                    <strong>Learning and Robotics Laboratory (LAR)</strong> was founded to democratize robotics,
                    computational intelligence, and open innovation.
                  </>
                )}
              </p>
              <p>
                {lang === 'pt'
                  ? 'No LAR, hardware impresso em 3D, sistemas embarcados, visão computacional e modelos modernos de Inteligência Artificial se encontram para criar plataformas acessíveis — como o robô social Roboldo e os kits CellBots — voltadas à educação pública, inclusão de crianças com TEA e formação científica de alto nível.'
                  : 'At LAR, 3D-printed hardware, embedded microcontrollers, computer vision, and modern AI models converge to create accessible platforms — such as the Roboldo social robot and CellBots kits — supporting public schools, autism inclusion, and scientific training.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800">
                <MapPin className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>UERN — Campus Avançado de Natal • Natal, RN</span>
              </div>
              <img
                src={isDark ? './brand/uern-logo-dark.png' : './brand/uern-logo.png'}
                alt="Logo UERN"
                className="h-7 w-auto object-contain opacity-90"
              />
            </div>
          </motion.div>

          {/* Right Brand & Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-5"
          >
            <div className="relative p-8 rounded-3xl bg-gradient-to-br from-white via-cyan-50/40 to-teal-50/40 dark:from-[#0b1826] dark:via-[#09131e] dark:to-[#0c1d29] border border-slate-200/90 dark:border-cyan-500/20 shadow-xl flex flex-col items-center text-center space-y-5">
              <img
                src={isDark ? './brand/lar-logo-full-dark.png' : './brand/lar-logo-full.png'}
                alt="Identidade Oficial LAR"
                className="h-44 w-auto object-contain drop-shadow-md"
              />
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed">
                {lang === 'pt'
                  ? 'Ensino, Pesquisa e Extensão conectados em código aberto na organização oficial ROBOLDO-UERN.'
                  : 'Teaching, Research, and Outreach united in open source under the official ROBOLDO-UERN organization.'}
              </p>
            </div>
          </motion.div>
        </div>

        {/* 4 Institutional Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ABOUT_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="p-6 rounded-2xl bg-white/85 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-800/90 hover:border-cyan-500/40 dark:hover:border-cyan-400/35 transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 dark:bg-cyan-400/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-300 mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                  {tr(pillar.title, lang)}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {tr(pillar.desc, lang)}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Real Lab Photo Gallery */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {lang === 'pt' ? 'Vivência no Laboratório' : 'Inside the Laboratory'}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {lang === 'pt'
                  ? 'Clique em qualquer registro para ampliar os protótipos, bancadas e momentos da equipe.'
                  : 'Click any photo to inspect our prototypes, workbenches, and team moments.'}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <motion.button
                key={photo.id}
                onClick={() => setLightboxIdx(idx)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-900 border border-slate-200 dark:border-slate-800 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <img
                  src={photo.src}
                  alt={tr(photo.title, lang)}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                <div className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500/25 text-cyan-200 border border-cyan-400/30 mb-1">
                    {tr(photo.category, lang)}
                  </span>
                  <div className="font-display text-sm font-semibold text-white leading-snug">
                    {tr(photo.title, lang)}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {openPhoto && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl bg-slate-900 border border-slate-700 overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setLightboxIdx(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/75 text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative bg-black flex items-center justify-center max-h-[72vh]">
                <img
                  src={openPhoto.src}
                  alt={tr(openPhoto.title, lang)}
                  className="max-h-[72vh] w-auto object-contain"
                />
                <button
                  onClick={() =>
                    setLightboxIdx((lightboxIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
                  }
                  className="absolute left-3 p-2.5 rounded-full bg-slate-950/75 text-white hover:bg-cyan-600 transition-colors cursor-pointer"
                  aria-label="Foto anterior"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % GALLERY_PHOTOS.length)}
                  className="absolute right-3 p-2.5 rounded-full bg-slate-950/75 text-white hover:bg-cyan-600 transition-colors cursor-pointer"
                  aria-label="Próxima foto"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-xs text-cyan-400">{tr(openPhoto.category, lang)}</span>
                  <h4 className="font-display text-lg font-bold text-white">{tr(openPhoto.title, lang)}</h4>
                  <p className="text-sm text-slate-300 mt-0.5">{tr(openPhoto.caption, lang)}</p>
                </div>
                <span className="font-mono text-xs text-slate-400 shrink-0">
                  {lightboxIdx + 1} / {GALLERY_PHOTOS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
