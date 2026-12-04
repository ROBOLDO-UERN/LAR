import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FocusSection } from './components/FocusSection';
import { EcosystemSection } from './components/EcosystemSection';
import { TeamSection } from './components/TeamSection';
import { PublicationsSection } from './components/PublicationsSection';
import { Language } from './data/larData';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('lar-lang');
    return saved === 'en' ? 'en' : 'pt';
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('lar-theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    localStorage.setItem('lar-lang', lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('lar-theme', isDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#060d14] text-slate-900 dark:text-slate-100 bg-lab-grid transition-colors duration-300">
      <Navbar
        lang={lang}
        setLang={setLang}
        isDark={isDark}
        toggleTheme={() => setIsDark((prev) => !prev)}
      />
      <main>
        <HeroSection lang={lang} isDark={isDark} />
        <AboutSection lang={lang} isDark={isDark} />
        <FocusSection lang={lang} />
        <EcosystemSection lang={lang} />
        <TeamSection lang={lang} />
        <PublicationsSection lang={lang} isDark={isDark} />
      </main>
    </div>
  );
};

export default App;
