import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  FlaskConical,
  HeartHandshake,
  Cpu,
  X,
  ChevronLeft,
  ChevronRight,
  Expand,
} from 'lucide-react';
import { ABOUT_VISUAL_CARDS, GALLERY_PHOTOS, Language, tr } from '../data/larData';

interface AboutSectionProps {
  lang: Language;
}

const ICONS = {
  cap: GraduationCap,
  flask: FlaskConical,
  heart: HeartHandshake,
  cpu: Cpu,
};

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const openPhoto = lightboxIdx !== null ? GALLERY_PHOTOS[lightboxIdx] : null;

  return (
    <section id="sobre" className="py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Visual About Split */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Visual Photo Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <div className="rounded-[32px] bg-gradient-to-br from-blue-600 to-blue-800 p-3 shadow-xl shadow-blue-900/15">
              <div className="rounded-[24px] overflow-hidden aspect-[4/3.6]">
                <img
                  src="./gallery/lar-library-team.webp"
                  alt="Comunidade LAR na UERN"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-4 py-3.5 flex items-center justify-between text-white">
                <div>
                  <div className="font-display font-bold text-sm">
                    {lang === 'pt' ? 'Laboratório Institucionalizado em 2019' : 'Established in 2019'}
                  </div>
                  <div className="text-xs text-blue-100">
                    {lang === 'pt' ? 'Departamento de Ciência da Computação • UERN' : 'Computer Science Dept • UERN'}
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-300 text-blue-950 font-display font-bold text-xs">
                  Natal/RN
                </span>
              </div>
            </div>
          </motion.div>

          {/* Concise Story + 4 Visual Pillar Tiles */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-3">
              <span className="inline-block px-3.5 py-1 rounded-full bg-amber-200/80 text-blue-950 text-xs font-bold uppercase tracking-wider">
                {lang === 'pt' ? 'Sobre o LAR' : 'About LAR'}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                {lang === 'pt'
                  ? 'Um laboratório feito por pessoas curiosas para transformar o ensino e a pesquisa'
                  : 'A laboratory built by curious minds transforming education and research'}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                {lang === 'pt'
                  ? 'Vinculado ao curso de Ciência da Computação da UERN (Campus Natal), o LAR reúne docentes e estudantes em projetos de robótica móvel, inteligência artificial, visão computacional e tecnologias educacionais acessíveis.'
                  : 'Part of UERN’s Computer Science program in Natal, LAR brings together faculty and students across mobile robotics, AI, computer vision, and accessible educational technologies.'}
              </p>
            </div>

            {/* 2x2 Clean Visual Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {ABOUT_VISUAL_CARDS.map((card) => {
                const Icon = ICONS[card.icon];
                const isBlue = card.tone === 'blue';
                return (
                  <div key={card.id} className="clean-card rounded-2xl p-5 flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center ${
                        isBlue
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-amber-200/80 text-amber-900'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display font-bold text-base text-slate-900">
                        {tr(card.title, lang)}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 leading-snug">
                        {tr(card.caption, lang)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Visual Gallery Strip */}
        <div id="galeria" className="space-y-6 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
                {lang === 'pt' ? 'Galeria Visual' : 'Photo Gallery'}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {lang === 'pt' ? 'O dia a dia no laboratório' : 'Life inside the lab'}
              </h3>
            </div>
            <p className="text-sm text-slate-500">
              {lang === 'pt' ? 'Toque em qualquer foto para ampliar' : 'Click any photo to expand'}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                onClick={() => setLightboxIdx(idx)}
                className="group clean-card rounded-3xl p-2.5 text-left cursor-pointer"
              >
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10]">
                  <img
                    src={photo.src}
                    alt={tr(photo.title, lang)}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-blue-900 shadow-xs">
                    {tr(photo.tag, lang)}
                  </span>
                  <span className="absolute bottom-3 right-3 p-2 rounded-full bg-amber-300 text-blue-950 opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
                <div className="px-2 pt-3 pb-1 font-display font-bold text-sm text-slate-800 group-hover:text-blue-700 transition-colors">
                  {tr(photo.title, lang)}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Clean Lightbox */}
      <AnimatePresence>
        {openPhoto && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl bg-white p-3 shadow-2xl"
            >
              <button
                onClick={() => setLightboxIdx(null)}
                className="absolute top-5 right-5 z-10 p-2 rounded-full bg-white/90 text-slate-800 hover:bg-amber-300 shadow-md cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative rounded-2xl overflow-hidden bg-slate-100 flex items-center justify-center max-h-[74vh]">
                <img
                  src={openPhoto.src}
                  alt={tr(openPhoto.title, lang)}
                  className="max-h-[74vh] w-auto object-contain"
                />
                <button
                  onClick={() =>
                    setLightboxIdx((lightboxIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
                  }
                  className="absolute left-3 p-2.5 rounded-full bg-white/90 text-blue-950 hover:bg-amber-300 shadow-md cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % GALLERY_PHOTOS.length)}
                  className="absolute right-3 p-2.5 rounded-full bg-white/90 text-blue-950 hover:bg-amber-300 shadow-md cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="px-3 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-200 text-blue-950 text-xs font-bold">
                    {tr(openPhoto.tag, lang)}
                  </span>
                  <h4 className="font-display font-bold text-base text-slate-900">
                    {tr(openPhoto.title, lang)}
                  </h4>
                </div>
                <span className="text-xs font-bold text-slate-400">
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
