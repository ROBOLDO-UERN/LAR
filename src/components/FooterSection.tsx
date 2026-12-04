import React from 'react';
import { Github, MapPin, ArrowUpRight } from 'lucide-react';
import { Language } from '../data/larData';

interface FooterSectionProps {
  lang: Language;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ lang }) => {
  return (
    <footer className="pt-8 pb-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Bright Blue + Yellow Invite Banner */}
        <div className="relative rounded-[32px] p-8 sm:p-10 overflow-hidden bg-gradient-to-r from-blue-800 via-blue-700 to-blue-600 text-white shadow-xl shadow-blue-900/15">
          <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-amber-300/30 blur-2xl" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="hidden sm:flex w-20 h-20 rounded-2xl bg-white p-2 shrink-0 items-center justify-center shadow-md">
                <img
                  src="./brand/lar-mascot-blue.png"
                  alt="Mascote LAR"
                  className="w-16 h-16 object-contain"
                />
              </div>
              <div className="space-y-1.5 max-w-xl">
                <span className="inline-block px-3 py-0.5 rounded-full bg-amber-300 text-blue-950 text-xs font-bold">
                  {lang === 'pt' ? 'Portas Abertas' : 'Open Lab'}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  {lang === 'pt'
                    ? 'Acompanhe nossos projetos e repositórios abertos'
                    : 'Follow our projects and open-source repositories'}
                </h3>
                <p className="text-sm text-blue-100">
                  {lang === 'pt'
                    ? 'Ciência da Computação • UERN — Campus Avançado de Natal'
                    : 'Computer Science • UERN — Natal Campus'}
                </p>
              </div>
            </div>

            <a
              href="https://github.com/ROBOLDO-UERN"
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-auto inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm bg-amber-300 hover:bg-amber-400 text-blue-950 shadow-lg transition-all shrink-0"
            >
              <Github className="w-4 h-4" />
              <span>{lang === 'pt' ? 'Explorar no GitHub' : 'Explore on GitHub'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Clean Bottom Bar */}
        <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src="./brand/lar-wordmark-blue.png"
              alt="LAR"
              className="h-9 w-auto object-contain"
            />
            <span className="h-6 w-px bg-slate-200" />
            <img
              src="./brand/uern-logo.png"
              alt="UERN"
              className="h-6 w-auto object-contain"
            />
          </div>

          <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-500">
            <div className="inline-flex items-center gap-1.5 font-medium text-slate-600">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>Av. Dr. João Medeiros Filho, 3419 — Natal / RN</span>
            </div>
            <p>© {new Date().getFullYear()} LAR • Laboratório de Aprendizagem Robótica (UERN)</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
