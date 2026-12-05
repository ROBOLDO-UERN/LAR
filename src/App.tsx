import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FocusSection } from './components/FocusSection';
import { RobotsSection } from './components/RobotsSection';
import { GallerySection } from './components/GallerySection';
import { TeamSection } from './components/TeamSection';
import { FooterSection } from './components/FooterSection';
import { ReadingRuler } from './components/ReadingRuler';
import { A11ySettings } from './components/AccessibilityMenu';
import { LANGUAGES, Language, UI_TEXT, tr } from './data/larData';

const DEFAULT_A11Y: A11ySettings = {
  fontScale: 100,
  highContrast: false,
  reduceMotion: false,
  readingRuler: false,
  grayscale: false,
  highlightLinks: false,
  wideSpacing: false,
};

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('lar-lang') as Language | null;
    return saved && LANGUAGES.some((l) => l.code === saved) ? saved : 'pt';
  });

  const [a11y, setA11y] = useState<A11ySettings>(() => {
    try {
      const saved = localStorage.getItem('lar-a11y');
      return saved ? { ...DEFAULT_A11Y, ...JSON.parse(saved) } : DEFAULT_A11Y;
    } catch {
      return DEFAULT_A11Y;
    }
  });

  useEffect(() => {
    localStorage.setItem('lar-lang', lang);
    const meta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
    document.documentElement.lang = meta.htmlLang;
    document.documentElement.dir = meta.dir;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('lar-a11y', JSON.stringify(a11y));
    const root = document.documentElement;
    root.style.fontSize = `${a11y.fontScale}%`;
    root.classList.toggle('high-contrast', a11y.highContrast);
    root.classList.toggle('grayscale-mode', a11y.grayscale);
    root.classList.toggle('highlight-links', a11y.highlightLinks);
    root.classList.toggle('wide-spacing', a11y.wideSpacing);
  }, [a11y]);

  const handleChangeFontScale = (fn: (prev: number) => number) => {
    setA11y((prev) => ({ ...prev, fontScale: fn(prev.fontScale) }));
  };

  const handleToggleA11y = (key: Exclude<keyof A11ySettings, 'fontScale'>) => {
    setA11y((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <MotionConfig reducedMotion={a11y.reduceMotion ? 'always' : 'user'}>
      <div className="min-h-screen bg-white text-slate-800">
        {/* eMAG Skip Links (Alt+1, Alt+2, Alt+3) */}
        <div className="sr-only focus-within:not-sr-only focus-within:fixed focus-within:top-3 focus-within:left-3 focus-within:z-[100] focus-within:flex focus-within:flex-wrap focus-within:gap-2">
          <a
            href="#main-content"
            accessKey="1"
            className="px-3.5 py-2 rounded-lg bg-[#153885] text-white text-xs font-semibold shadow-lg"
          >
            {tr(UI_TEXT.a11ySkip, lang)} [1]
          </a>
          <a
            href="#main-nav"
            accessKey="2"
            className="px-3.5 py-2 rounded-lg bg-[#153885] text-white text-xs font-semibold shadow-lg"
          >
            {tr(UI_TEXT.a11ySkipNav, lang)} [2]
          </a>
          <a
            href="#main-footer"
            accessKey="3"
            className="px-3.5 py-2 rounded-lg bg-[#153885] text-white text-xs font-semibold shadow-lg"
          >
            {tr(UI_TEXT.a11ySkipFooter, lang)} [3]
          </a>
        </div>

        <ReadingRuler enabled={a11y.readingRuler} />

        <Navbar
          lang={lang}
          setLang={setLang}
          a11y={a11y}
          onChangeFontScale={handleChangeFontScale}
          onToggleA11y={handleToggleA11y}
          onResetA11y={() => setA11y(DEFAULT_A11Y)}
        />

        <main id="main-content">
          <HeroSection lang={lang} />
          <AboutSection lang={lang} />
          <FocusSection lang={lang} />
          <RobotsSection lang={lang} />
          <GallerySection lang={lang} />
          <TeamSection lang={lang} />
        </main>

        <FooterSection lang={lang} />
      </div>
    </MotionConfig>
  );
};

export default App;
