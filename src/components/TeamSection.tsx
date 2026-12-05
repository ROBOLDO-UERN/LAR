import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Mail, Check, X } from 'lucide-react';
import { TEAM_MEMBERS, TeamMember, Language, UI_TEXT, tr } from '../data/larData';

interface TeamSectionProps {
  lang: Language;
}

type FilterGroup = 'all' | 'professor' | 'student';

export const TeamSection: React.FC<TeamSectionProps> = ({ lang }) => {
  const [filter, setFilter] = useState<FilterGroup>('all');
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const professors = TEAM_MEMBERS.filter((m) => m.group === 'professor');
  const students = TEAM_MEMBERS.filter((m) => m.group === 'student');

  useEffect(() => {
    if (!selectedMember) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMember(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedMember]);

  const copyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 2000);
  };

  const renderAvatar = (member: TeamMember, className = 'aspect-[4/3] w-full') => {
    const isProf = member.group === 'professor';

    return (
      <div
        className={`relative overflow-hidden ${className} ${
          isProf ? 'bg-[#153885]/10' : 'bg-amber-50'
        }`}
      >
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.fullName}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className={`w-full h-full flex items-center justify-center font-display font-bold text-4xl ${
              isProf
                ? 'bg-gradient-to-br from-[#153885] to-[#122D6B] text-[#F2B705]'
                : 'bg-gradient-to-br from-amber-100 to-amber-200/80 text-[#122D6B]'
            }`}
          >
            {member.initials}
          </div>
        )}
        <div
          className={`absolute bottom-0 inset-x-0 h-1 ${
            isProf ? 'bg-[#153885]' : 'bg-[#F2B705]'
          }`}
        />
      </div>
    );
  };

  const renderMember = (member: TeamMember, idx: number, compact = false) => {
    const isProf = member.group === 'professor';

    return (
      <motion.button
        key={member.id}
        type="button"
        onClick={() => setSelectedMember(member)}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.35, delay: idx * 0.05 }}
        whileHover={{ y: -5 }}
        className={`group relative overflow-hidden text-start cursor-pointer bg-slate-900 shadow-lg shadow-blue-950/10 hover:shadow-2xl hover:shadow-blue-900/25 ring-1 ring-slate-200/80 hover:ring-[#F2B705]/70 transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-[#153885] ${
          compact ? 'rounded-2xl aspect-[3/3.6]' : 'rounded-3xl aspect-[4/4.4]'
        }`}
      >
        {/* Full-bleed Portrait */}
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.fullName}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div
            className={`absolute inset-0 w-full h-full flex items-center justify-center font-display font-bold transition-transform duration-500 group-hover:scale-105 ${
              compact ? 'text-3xl' : 'text-5xl'
            } ${
              isProf
                ? 'bg-gradient-to-br from-[#153885] via-[#122D6B] to-[#0a193d] text-[#F2B705]'
                : 'bg-gradient-to-br from-[#1e3a8a] via-[#153885] to-[#0f172a] text-[#FCD34D]'
            }`}
          >
            {member.initials}
          </div>
        )}

        {/* Rich Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#091536]/95 via-[#0f2357]/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300" />

        {/* Subtle Top-Right Interactive Action Circle */}
        <div
          className={`absolute rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white group-hover:bg-[#F2B705] group-hover:text-[#122D6B] group-hover:border-[#F2B705] group-hover:scale-110 transition-all duration-300 ${
            compact ? 'top-3 end-3 w-7 h-7' : 'top-4 end-4 w-9 h-9'
          }`}
        >
          <ArrowUpRight className={`${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5`} />
        </div>

        {/* Bottom Identity Overlay */}
        <div className={`absolute inset-x-0 bottom-0 flex flex-col justify-end ${compact ? 'p-3.5 sm:p-4' : 'p-5 sm:p-6'}`}>
          <div
            className={`h-1 rounded-full transition-all duration-300 ${
              compact ? 'w-6 mb-2 group-hover:w-10' : 'w-8 mb-3 group-hover:w-14'
            } ${isProf ? 'bg-[#60A5FA]' : 'bg-[#F2B705]'}`}
          />
          <h4 className={`font-display font-bold text-white leading-tight ${compact ? 'text-sm sm:text-base' : 'text-xl'}`}>
            {member.name}
          </h4>
          <p className={`font-medium text-blue-100/90 mt-0.5 line-clamp-1 group-hover:text-amber-200 transition-colors ${compact ? 'text-[11px] sm:text-xs' : 'text-xs sm:text-sm'}`}>
            {tr(member.role, lang)}
          </p>
        </div>
      </motion.button>
    );
  };

  return (
    <section id="equipe" className="py-16 lg:py-24 bg-white border-t border-slate-200/80 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Left-Aligned Header + Clean Underline Filter */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-slate-200 pb-5">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              {tr(UI_TEXT.teamTitle, lang)}
            </h2>
          </div>

          <div className="flex items-center gap-5">
            {(
              [
                { id: 'all', label: tr(UI_TEXT.tabAll, lang) },
                { id: 'professor', label: tr(UI_TEXT.tabProfessors, lang) },
                { id: 'student', label: tr(UI_TEXT.tabStudents, lang) },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`pb-2 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#122D6B] border-[#F2B705]'
                      : 'text-slate-500 border-transparent hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-12">
          {(filter === 'all' || filter === 'professor') && (
            <div className="space-y-5">
              <h3 className="font-display text-lg font-bold text-slate-800 flex items-center gap-2">
                <span className="w-2 h-4 bg-[#153885] inline-block" />
                {tr(UI_TEXT.headingProfessors, lang)}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {professors.map((m, idx) => renderMember(m, idx))}
              </div>
            </div>
          )}

          {(filter === 'all' || filter === 'student') && (
            <div className="space-y-5">
              <h3 className="font-display text-lg font-bold text-slate-800 flex items-center gap-2">
                <span className="w-2 h-4 bg-[#F2B705] inline-block" />
                {tr(UI_TEXT.headingStudents, lang)}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {students.map((m, idx) => renderMember(m, idx, true))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Member Details Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="member-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-white overflow-hidden shadow-2xl border border-slate-200"
            >
              <button
                onClick={() => setSelectedMember(null)}
                aria-label="Close"
                className="absolute top-3.5 end-3.5 z-10 p-2 rounded-full bg-white/90 hover:bg-[#FCD34D] text-slate-800 shadow transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {renderAvatar(selectedMember, 'aspect-[16/10] w-full')}

              <div className="p-6 sm:p-7 space-y-4">
                <div>
                  <h3 id="member-modal-title" className="font-display text-2xl font-bold text-slate-900 leading-tight">
                    {selectedMember.fullName}
                  </h3>
                  <p className="text-sm font-semibold text-[#153885] mt-1">
                    {tr(selectedMember.role, lang)}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {tr(selectedMember.summary, lang)}
                </p>

                <p className="text-xs font-medium text-slate-500">
                  {selectedMember.areas.map((area) => tr(area, lang)).join(' · ')}
                </p>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
                  <div className="flex flex-wrap items-center gap-4">
                    {selectedMember.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#153885] hover:underline"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>

                  {selectedMember.email && (
                    <button
                      onClick={() => copyEmail(selectedMember.email!)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/80 text-slate-700 transition-colors cursor-pointer"
                      title={selectedMember.email}
                    >
                      {copiedEmail === selectedMember.email ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">{tr(UI_TEXT.copied, lang)}</span>
                        </>
                      ) : (
                        <>
                          <Mail className="w-3.5 h-3.5 text-[#153885]" />
                          <span>{selectedMember.email}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
