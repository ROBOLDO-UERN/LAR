import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Globe, Github, Menu, X, ArrowUpRight } from 'lucide-react';
import { Language } from '../data/larData';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  isDark: boolean;
  toggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: 'inicio', pt: 'Início', en: 'Home' },
  { id: 'sobre', pt: 'Sobre o LAR', en: 'About LAR' },
  { id: 'focos', pt: 'Nossos Focos', en: 'Research Focus' },
  { id: 'ecossistema', pt: 'Ecossistema', en: 'Ecosystem' },
  { id: 'equipe', pt: 'Equipe', en: 'Team' },
  { id: 'publicacoes', pt: 'Publicações', en: 'Publications' },
];

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, isDark, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('inicio');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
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
          ? 'py-2.5 bg-white/85 dark:bg-[#060d14]/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-cyan-500/15 shadow-lg shadow-slate-900/5 dark:shadow-cyan-950/20'
          : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#inicio"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="LAR - Laboratório de Aprendizagem Robótica"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/15 to-teal-500/15 dark:from-cyan-400/15 dark:to-teal-500/10 border border-cyan-600/20 dark:border-cyan-400/25 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
            <img
              src="./brand/lar-mascot.png"
              alt="Mascote LAR"
              className="w-8 h-8 object-contain dark:brightness-125 dark:contrast-110"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-lg tracking-tight text-slate-900 dark:text-white leading-none">
                LAR
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20">
                UERN
              </span>
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block leading-tight mt-0.5">
              {lang === 'pt' ? 'Lab. de Aprendizagem Robótica' : 'Learning & Robotics Lab'}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-md">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-slate-900 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white dark:bg-cyan-500/15 border border-slate-200/90 dark:border-cyan-400/30 shadow-sm -z-10"
                  />
                )}
                {lang === 'pt' ? item.pt : item.en}
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900/80 hover:bg-slate-200/80 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
            title={lang === 'pt' ? 'Switch to English' : 'Mudar para Português'}
          >
            <Globe className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900/80 hover:bg-slate-200/80 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
            aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          <a
            href="https://github.com/ROBOLDO-UERN"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 shadow-md shadow-cyan-600/20 transition-all"
          >
            <Github className="w-3.5 h-3.5" />
            <span>ROBOLDO-UERN</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
          </a>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-white/95 dark:bg-[#08121c]/95 backdrop-blur-xl border-b border-slate-200 dark:border-cyan-500/20"
          >
            <div className="px-4 py-4 flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeId === item.id
                      ? 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {lang === 'pt' ? item.pt : item.en}
                </a>
              ))}
              <a
                href="https://github.com/ROBOLDO-UERN"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-600 to-teal-600"
              >
                <Github className="w-4 h-4" />
                <span>GitHub • ROBOLDO-UERN</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
