import React from 'react';
import { Github, MapPin, ArrowUpRight } from 'lucide-react';
import { Language, UI_TEXT, tr } from '../data/larData';

interface FooterSectionProps {
  lang: Language;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ lang }) => {
  return (
    <footer id="main-footer" className="bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Clean Institutional Strip */}
        <div className="rounded-2xl bg-[#122D6B] px-6 py-8 sm:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-white">
          <div className="space-y-1.5 max-w-xl">
            <h3 className="font-display text-xl sm:text-2xl font-bold">
              {tr(UI_TEXT.footerBannerTitle, lang)}
            </h3>
            <p className="text-sm text-blue-100">
              {tr(UI_TEXT.footerBannerSub, lang)}
            </p>
          </div>

          <a
            href="https://github.com/ROBOLDO-UERN"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-lg font-bold text-sm bg-[#F2B705] hover:bg-[#eab308] text-[#122D6B] transition-colors shrink-0"
          >
            <Github className="w-4 h-4" />
            <span>{tr(UI_TEXT.footerCta, lang)}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Bottom Credits */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-2">
          <div className="flex items-center gap-4">
            <img
              src="./brand/lar-wordmark-blue.png"
              alt="LAR"
              className="h-8 w-auto object-contain"
            />
            <span className="h-5 w-px bg-slate-300" />
            <img
              src="./brand/uern-logo.png"
              alt="UERN"
              className="h-5 w-auto object-contain"
            />
          </div>

          <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-500">
            <div className="inline-flex items-center gap-1.5 font-medium text-slate-600">
              <MapPin className="w-3.5 h-3.5 text-[#153885]" />
              <span>Av. Dr. João Medeiros Filho, 3419 — Natal / RN, Brasil</span>
            </div>
            <p>© {new Date().getFullYear()} LAR • UERN</p>
            <p className="text-[11px] text-slate-400">{tr(UI_TEXT.a11yStatement, lang)}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
