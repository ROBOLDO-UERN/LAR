import React from 'react';
import { FOCUS_AREAS, FocusItem, Language, tr } from '../data/larData';

interface FocusSectionProps {
  lang: Language;
}

const FocusIllustration: React.FC<{ type: FocusItem['visualType'] }> = ({ type }) => {
  switch (type) {
    case 'edu':
      return (
        <svg viewBox="0 0 240 110" className="w-full h-28">
          <circle cx="192" cy="28" r="16" fill="#FDE047" opacity="0.7" />
          <rect x="74" y="24" width="92" height="62" rx="20" fill="#DBEAFE" stroke="#2563EB" strokeWidth="3" />
          <rect x="90" y="38" width="60" height="26" rx="9" fill="#1D4ED8" />
          <path d="M 102 53 Q 108 45 114 53" fill="none" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 126 53 Q 132 45 138 53" fill="none" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="94" y1="24" x2="88" y2="12" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          <circle cx="87" cy="10" r="5" fill="#F59E0B" />
          <line x1="146" y1="24" x2="152" y2="12" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          <circle cx="153" cy="10" r="5" fill="#F59E0B" />
          {/* Open book */}
          <path d="M 88 94 L 120 86 L 152 94 L 120 102 Z" fill="#FEF08A" stroke="#1E40AF" strokeWidth="2.5" />
          <line x1="120" y1="86" x2="120" y2="102" stroke="#1E40AF" strokeWidth="2.5" />
        </svg>
      );
    case 'ai':
      return (
        <svg viewBox="0 0 240 110" className="w-full h-28">
          {/* Camera / Vision corners */}
          <path d="M 48 30 L 48 20 L 60 20" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <path d="M 192 30 L 192 20 L 180 20" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <path d="M 48 80 L 48 90 L 60 90" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <path d="M 192 80 L 192 90 L 180 90" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          {/* Neural connections */}
          <line x1="75" y1="36" x2="120" y2="55" stroke="#93C5FD" strokeWidth="2.5" />
          <line x1="75" y1="74" x2="120" y2="55" stroke="#93C5FD" strokeWidth="2.5" />
          <line x1="120" y1="55" x2="165" y2="36" stroke="#93C5FD" strokeWidth="2.5" />
          <line x1="120" y1="55" x2="165" y2="74" stroke="#93C5FD" strokeWidth="2.5" />
          <circle cx="75" cy="36" r="9" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
          <circle cx="75" cy="74" r="9" fill="#FEF08A" stroke="#D97706" strokeWidth="2.5" />
          <circle cx="120" cy="55" r="16" fill="#1D4ED8" />
          <circle cx="120" cy="55" r="6" fill="#FACC15" />
          <circle cx="165" cy="36" r="9" fill="#FEF08A" stroke="#D97706" strokeWidth="2.5" />
          <circle cx="165" cy="74" r="9" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
        </svg>
      );
    case 'rover':
      return (
        <svg viewBox="0 0 240 110" className="w-full h-28">
          {/* Radar waves */}
          <path d="M 152 38 A 22 22 0 0 1 172 58" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <path d="M 160 28 A 34 34 0 0 1 186 60" fill="none" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
          {/* Ground line */}
          <line x1="42" y1="88" x2="198" y2="88" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="6 6" />
          {/* Rover chassis */}
          <rect x="72" y="48" width="76" height="26" rx="10" fill="#2563EB" />
          <rect x="92" y="34" width="32" height="16" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.5" />
          <circle cx="116" cy="42" r="4" fill="#F59E0B" />
          {/* Wheels */}
          <circle cx="88" cy="76" r="11" fill="#1E3A8A" />
          <circle cx="88" cy="76" r="4.5" fill="#FACC15" />
          <circle cx="132" cy="76" r="11" fill="#1E3A8A" />
          <circle cx="132" cy="76" r="4.5" fill="#FACC15" />
        </svg>
      );
    case 'inclusion':
      return (
        <svg viewBox="0 0 240 110" className="w-full h-28">
          <circle cx="98" cy="55" r="28" fill="#DBEAFE" stroke="#2563EB" strokeWidth="3" />
          <circle cx="142" cy="55" r="28" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" fillOpacity="0.85" />
          <path
            d="M 120 68 C 120 68 104 57 104 47 C 104 41 109 38 114 41 C 117 43 120 46 120 46 C 120 46 123 43 126 41 C 131 38 136 41 136 47 C 136 57 120 68 120 68 Z"
            fill="#1D4ED8"
          />
          <circle cx="62" cy="30" r="5" fill="#FACC15" />
          <circle cx="178" cy="78" r="6" fill="#3B82F6" />
        </svg>
      );
    case 'maker':
      return (
        <svg viewBox="0 0 240 110" className="w-full h-28">
          {/* Circuit pins */}
          {[42, 55, 68].map((y) => (
            <React.Fragment key={y}>
              <line x1="66" y1={y} x2="86" y2={y} stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
              <line x1="154" y1={y} x2="174" y2={y} stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            </React.Fragment>
          ))}
          {[102, 120, 138].map((x) => (
            <React.Fragment key={x}>
              <line x1={x} y1="18" x2={x} y2="30" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
              <line x1={x} y1="80" x2={x} y2="92" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
            </React.Fragment>
          ))}
          <rect x="86" y="28" width="68" height="54" rx="12" fill="#1D4ED8" />
          <rect x="98" y="40" width="44" height="30" rx="6" fill="#FEF08A" />
          <text x="120" y="59" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="800">
            IoT 3D
          </text>
        </svg>
      );
    case 'graphics':
      return (
        <svg viewBox="0 0 240 110" className="w-full h-28">
          {/* Stacked 3D Isometric Layers */}
          <polygon points="120,52 170,72 120,92 70,72" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
          <polygon points="120,36 170,56 120,76 70,56" fill="#FEF08A" stroke="#D97706" strokeWidth="2.5" />
          <polygon points="120,20 170,40 120,60 70,40" fill="#2563EB" fillOpacity="0.9" />
          <circle cx="120" cy="40" r="5" fill="#FACC15" />
        </svg>
      );
  }
};

export const FocusSection: React.FC<FocusSectionProps> = ({ lang }) => {
  return (
    <section
      id="focos"
      className="py-20 lg:py-28 relative bg-gradient-to-b from-blue-50/70 via-white to-amber-50/40 border-y border-slate-200/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Centered Clean Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block px-4 py-1 rounded-full bg-amber-300/85 text-blue-950 text-xs font-bold uppercase tracking-wider">
            {lang === 'pt' ? 'Nossos Focos' : 'Our Focus Areas'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {lang === 'pt'
              ? 'O que pesquisamos e construímos no LAR'
              : 'What we research and build at LAR'}
          </h2>
          <p className="text-slate-600 text-base">
            {lang === 'pt'
              ? 'Seis áreas que se complementam para transformar ciência da computação em inovação real.'
              : 'Six complementary pillars turning computer science into real-world innovation.'}
          </p>
        </div>

        {/* Clean Visual Bento Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FOCUS_AREAS.map((focus) => {
            const isWarm = focus.theme === 'yellow' || focus.theme === 'amber' || focus.theme === 'gold';

            return (
              <div
                key={focus.id}
                className="clean-card rounded-[28px] p-5 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Illustrated Visual Header */}
                  <div
                    className={`rounded-2xl p-3 relative overflow-hidden border transition-colors ${
                      isWarm
                        ? 'bg-gradient-to-br from-amber-50 via-yellow-50/70 to-blue-50/40 border-amber-200/70'
                        : 'bg-gradient-to-br from-blue-50 via-sky-50/60 to-amber-50/40 border-blue-100'
                    }`}
                  >
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold mb-1 ${
                        isWarm
                          ? 'bg-amber-300/80 text-blue-950'
                          : 'bg-blue-700 text-white'
                      }`}
                    >
                      {tr(focus.badge, lang)}
                    </span>
                    <div className="group-hover:scale-105 transition-transform duration-300">
                      <FocusIllustration type={focus.visualType} />
                    </div>
                  </div>

                  {/* Clean Title + 1-line concise description */}
                  <div className="px-1 space-y-1.5">
                    <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {tr(focus.title, lang)}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {tr(focus.tagline, lang)}
                    </p>
                  </div>
                </div>

                {/* Soft Visual Tags */}
                <div className="px-1 pt-4 mt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {focus.tags.map((tag, i) => (
                    <span
                      key={i}
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                        i % 2 === 0
                          ? 'bg-blue-50 text-blue-800'
                          : 'bg-amber-100/80 text-amber-950'
                      }`}
                    >
                      {tr(tag, lang)}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
