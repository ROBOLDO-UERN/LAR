import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Github, Menu, X, ArrowUpRight } from 'lucide-react';
import { Language } from '../data/larData';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

const NAV_ITEMS = [
  { id: 'inicio', pt: 'Início', en: 'Home' },
  { id: 'sobre', pt: 'Sobre', en: 'About' },
  { id: 'focos', pt: 'Nossos Focos', en: 'Focus Areas' },
  { id: 'galeria', pt: 'Galeria', en: 'Gallery' },
  { id: 'equipe', pt: 'Equipe', en: 'Team' },
];

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('inicio');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const scrollPos = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-sm'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-50 to-amber-50 border border-blue-200/80 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <img
              src="./brand/lar-mascot-blue.png"
              alt="LAR"
              className="w-8 h-8 object-contain"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-xl tracking-tight text-blue-950 leading-none">
                LAR
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-300/80 text-blue-950">
                UERN
              </span>
            </div>
            <span className="text-[11px] font-medium text-slate-500 hidden sm:block mt-0.5">
              {lang === 'pt' ? 'Aprendizagem Robótica' : 'Learning & Robotics'}
            </span>
          </div>
        </a>

        {/* Desktop Pill Nav */}
        <nav className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-white/90 border border-slate-200/90 shadow-xs">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                  isActive ? 'text-blue-950' : 'text-slate-600 hover:text-blue-700'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navBubble"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-amber-300/85 -z-10"
                  />
                )}
                {lang === 'pt' ? item.pt : item.en}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-blue-50 border border-slate-200 transition-colors cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-blue-600" />
            <span>{lang.toUpperCase()}</span>
          </button>

          <a
            href="https://github.com/ROBOLDO-UERN"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 shadow-md shadow-blue-700/20 transition-all"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-amber-300" />
          </a>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-xl text-slate-700 bg-white border border-slate-200 cursor-pointer"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-white border-b border-slate-200 shadow-lg"
          >
            <div className="px-4 py-4 flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold ${
                    activeId === item.id
                      ? 'bg-amber-300/70 text-blue-950'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {lang === 'pt' ? item.pt : item.en}
                </a>
              ))}
              <a
                href="https://github.com/ROBOLDO-UERN"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-700"
              >
                <Github className="w-4 h-4" />
                <span>GitHub • LAR / UERN</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
