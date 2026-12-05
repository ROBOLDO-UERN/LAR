import React, { useEffect, useRef, useState } from 'react';
import { Globe, ChevronDown, Check, Github, Menu, X, ArrowUpRight } from 'lucide-react';
import { LANGUAGES, Language, UI_TEXT, tr } from '../data/larData';
import { AccessibilityMenu, A11ySettings } from './AccessibilityMenu';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  a11y: A11ySettings;
  onChangeFontScale: (fn: (prev: number) => number) => void;
  onToggleA11y: (key: Exclude<keyof A11ySettings, 'fontScale'>) => void;
  onResetA11y: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  a11y,
  onChangeFontScale,
  onToggleA11y,
  onResetA11y,
}) => {
  const [activeId, setActiveId] = useState('inicio');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { id: 'inicio', label: tr(UI_TEXT.navHome, lang) },
    { id: 'sobre', label: tr(UI_TEXT.navAbout, lang) },
    { id: 'focos', label: tr(UI_TEXT.navFocus, lang) },
    { id: 'robos', label: tr(UI_TEXT.navRobots, lang) },
    { id: 'galeria', label: tr(UI_TEXT.navGallery, lang) },
    { id: 'equipe', label: tr(UI_TEXT.navTeam, lang) },
  ];

  const currentLang = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + 180;
      const ids = ['inicio', 'sobre', 'focos', 'robos', 'galeria', 'equipe'];
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= pos) {
          setActiveId(ids[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
        {/* Lab Brand Lockup */}
        <a href="#inicio" className="flex items-center gap-3 group shrink-0">
          <img
            src="./brand/lar-mascot-blue.png"
            alt="LAR"
            className="w-9 h-9 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl tracking-tight text-[#122D6B] leading-none">
              LAR
            </span>
            <span className="text-[11px] font-medium text-slate-500 leading-tight mt-0.5 hidden sm:block">
              UERN • Natal
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav id="main-nav" aria-label="Menu principal" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#122D6B] font-semibold'
                    : 'text-slate-600 hover:text-[#122D6B]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Utilities: Accessibility + Language + GitHub + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <AccessibilityMenu
            lang={lang}
            settings={a11y}
            onChangeFontScale={onChangeFontScale}
            onToggle={onToggleA11y}
            onResetAll={onResetA11y}
          />

          {/* 7-Language Selector Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setLangOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
              aria-expanded={langOpen}
            >
              <Globe className="w-3.5 h-3.5 text-[#153885]" />
              <span>{currentLang.short}</span>
              <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
            </button>

            {langOpen && (
              <div
                dir="ltr"
                className="absolute end-0 mt-1.5 w-44 rounded-xl bg-white border border-slate-200 shadow-lg py-1.5 z-50 text-slate-800"
              >
                {LANGUAGES.map((opt) => {
                  const selected = opt.code === lang;
                  return (
                    <button
                      key={opt.code}
                      onClick={() => {
                        setLang(opt.code);
                        setLangOpen(false);
                      }}
                      className={`w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer ${
                        selected ? 'font-semibold text-[#153885] bg-slate-50' : 'font-medium text-slate-700'
                      }`}
                    >
                      <span>{opt.nativeName}</span>
                      <span className="flex items-center gap-1 text-[10px] text-slate-400 font-semibold">
                        {opt.short}
                        {selected && <Check className="w-3.5 h-3.5 text-[#153885]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href="https://github.com/ROBOLDO-UERN"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 hover:text-[#122D6B] hover:bg-slate-100 transition-colors"
            title="GitHub ROBOLDO-UERN"
          >
            <Github className="w-4 h-4" />
            <span className="hidden lg:inline">GitHub</span>
            <ArrowUpRight className="w-3 h-3 text-slate-400" />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1 shadow-lg">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeId === item.id
                  ? 'bg-slate-100 text-[#122D6B] font-semibold'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://github.com/ROBOLDO-UERN"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-[#122D6B]"
          >
            <Github className="w-4 h-4" />
            <span>GitHub • ROBOLDO-UERN</span>
          </a>
        </div>
      )}
    </header>
  );
};
