import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { GALLERY_PHOTOS, Language, UI_TEXT, tr } from '../data/larData';

interface GallerySectionProps {
  lang: Language;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ lang }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = GALLERY_PHOTOS.length;
  const currentPhoto = GALLERY_PHOTOS[currentIdx];

  const goPrev = () => setCurrentIdx((i) => (i - 1 + total) % total);
  const goNext = () => setCurrentIdx((i) => (i + 1) % total);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrentIdx((i) => (i + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, total]);

  return (
    <section id="galeria" className="py-16 lg:py-24 bg-[#F8FAFF] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {tr(UI_TEXT.galleryTitle, lang)}
          </h2>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <button
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            >
              {paused ? <Play className="w-3.5 h-3.5 text-[#153885]" /> : <Pause className="w-3.5 h-3.5 text-[#153885]" />}
              <span>{currentIdx + 1} / {total}</span>
            </button>
          </div>
        </div>

        {/* Main Slideshow Stage */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative rounded-3xl overflow-hidden bg-white p-2.5 sm:p-3 border border-slate-200/90 shadow-lg shadow-blue-950/8"
        >
          <div className="relative rounded-2xl overflow-hidden aspect-[16/9] sm:aspect-[16/8.5] bg-slate-100">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentPhoto.id}
                src={currentPhoto.src}
                alt={tr(currentPhoto.title, lang)}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>

            {/* Prev / Next Controls */}
            <button
              onClick={goPrev}
              aria-label="Previous slide"
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-[#FCD34D] text-[#122D6B] shadow-md transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goNext}
              aria-label="Next slide"
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-[#FCD34D] text-[#122D6B] shadow-md transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption + Progress Dots */}
          <div className="px-2 sm:px-3 pt-3.5 pb-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="font-display font-semibold text-sm sm:text-base text-slate-800">
              {tr(currentPhoto.title, lang)}
            </p>

            <div className="flex items-center gap-1.5 shrink-0">
              {GALLERY_PHOTOS.map((photo, idx) => {
                const active = idx === currentIdx;
                return (
                  <button
                    key={photo.id}
                    onClick={() => setCurrentIdx(idx)}
                    aria-label={tr(photo.title, lang)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      active ? 'w-7 bg-[#153885]' : 'w-2 bg-slate-300 hover:bg-amber-400'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Thumbnail Strip */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {GALLERY_PHOTOS.map((photo, idx) => {
            const active = idx === currentIdx;
            return (
              <button
                key={photo.id}
                onClick={() => setCurrentIdx(idx)}
                className={`group rounded-xl overflow-hidden aspect-[16/10] border-2 transition-all cursor-pointer ${
                  active
                    ? 'border-[#153885] ring-2 ring-amber-300/80 scale-[1.02]'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={photo.src}
                  alt={tr(photo.title, lang)}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
