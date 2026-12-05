import React from 'react';
import { ABOUT_HIGHLIGHTS, Language, UI_TEXT, tr } from '../data/larData';

interface AboutSectionProps {
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  return (
    <section id="sobre" className="py-16 lg:py-24 bg-[#F8FAFC] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: ONLY the clean image without blue wrapper card */}
          <div className="lg:col-span-5">
            <img
              src="./gallery/lar-library-team.webp"
              alt="Comunidade LAR na UERN"
              loading="lazy"
              className="w-full h-auto rounded-2xl object-cover shadow-sm"
            />
          </div>

          {/* Right: Editorial Lab Description */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                {tr(UI_TEXT.aboutTitle, lang)}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                {tr(UI_TEXT.aboutParagraph, lang)}
              </p>
            </div>

            {/* Clean Architectural Border-Left Highlights */}
            <div className="grid sm:grid-cols-2 gap-6 pt-2">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className={`ps-4 border-s-[3px] ${
                    item.accent === 'blue' ? 'border-[#153885]' : 'border-[#F2B705]'
                  }`}
                >
                  <h3 className="font-display font-bold text-base text-slate-900">
                    {tr(item.title, lang)}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-snug">
                    {tr(item.desc, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
