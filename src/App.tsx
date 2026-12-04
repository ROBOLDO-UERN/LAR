import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FocusSection } from './components/FocusSection';
import { TeamSection } from './components/TeamSection';
import { FooterSection } from './components/FooterSection';
import { Language } from './data/larData';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('lar-lang');
    return saved === 'en' ? 'en' : 'pt';
  });

  useEffect(() => {
    localStorage.setItem('lar-lang', lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  return (
    <div className="min-h-screen bg-[#F8FAFF] text-slate-800">
      <Navbar lang={lang} setLang={setLang} />
      <main>
        <HeroSection lang={lang} />
        <AboutSection lang={lang} />
        <FocusSection lang={lang} />
        <TeamSection lang={lang} />
      </main>
      <FooterSection lang={lang} />
    </div>
  );
};

export default App;
