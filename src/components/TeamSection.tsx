import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  Sparkles,
  Github,
  ExternalLink,
  Mail,
  Check,
} from 'lucide-react';
import { TEAM_MEMBERS, TeamMember, Language, tr } from '../data/larData';

interface TeamSectionProps {
  lang: Language;
}

type FilterGroup = 'all' | 'professor' | 'student';

export const TeamSection: React.FC<TeamSectionProps> = ({ lang }) => {
  const [filter, setFilter] = useState<FilterGroup>('all');
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const professors = TEAM_MEMBERS.filter((m) => m.group === 'professor');
  const students = TEAM_MEMBERS.filter((m) => m.group === 'student');

  const copyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 2000);
  };

  const renderCard = (member: TeamMember) => {
    const isProf = member.group === 'professor';

    return (
      <motion.article
        layout
        key={member.id}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="clean-card rounded-[28px] overflow-hidden flex flex-col justify-between group"
      >
        <div>
          {/* Soft Visual Top Banner */}
          <div
            className={`h-20 relative ${
              isProf
                ? 'bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500'
                : 'bg-gradient-to-r from-amber-300 via-amber-200 to-blue-200'
            }`}
          >
            <span
              className={`absolute top-3 right-3 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold shadow-xs ${
                isProf
                  ? 'bg-amber-300 text-blue-950'
                  : 'bg-white/95 text-blue-900'
              }`}
            >
              {isProf ? <GraduationCap className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5 text-amber-500" />}
              {tr(member.roleBadge, lang)}
            </span>
          </div>

          {/* Avatar overlapping banner + Clean Info */}
          <div className="relative z-10 px-6 pb-4 -mt-8 space-y-3">
            <div className="w-16 h-16 rounded-2xl p-1 bg-white shadow-md inline-flex items-center justify-center group-hover:scale-105 transition-transform">
              <div
                className={`w-full h-full rounded-xl flex items-center justify-center font-display font-bold text-xl ${
                  isProf
                    ? 'bg-blue-700 text-amber-300'
                    : 'bg-amber-300 text-blue-950'
                }`}
              >
                {member.initials}
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 leading-tight">
                {member.name}
              </h3>
              <p className="text-xs font-medium text-slate-400 mt-0.5">{member.fullName}</p>
            </div>

            <p className="text-sm text-slate-600 leading-snug">
              {tr(member.headline, lang)}
            </p>

            {/* Clean Visual Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {member.tags.map((tag, i) => (
                <span
                  key={i}
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                    isProf
                      ? 'bg-blue-50 text-blue-800'
                      : 'bg-amber-100/75 text-amber-950'
                  }`}
                >
                  {tr(tag, lang)}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Minimal Action Footer */}
        <div className="px-6 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {member.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-blue-700 hover:text-white border border-slate-200/90 transition-colors"
              >
                {link.kind === 'github' ? (
                  <Github className="w-3.5 h-3.5" />
                ) : (
                  <ExternalLink className="w-3.5 h-3.5" />
                )}
                <span>{link.label}</span>
              </a>
            ))}
          </div>

          {member.email && (
            <button
              onClick={() => copyEmail(member.email!)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-200/70 hover:bg-amber-300 text-blue-950 transition-colors cursor-pointer"
              title={member.email}
            >
              {copiedEmail === member.email ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{lang === 'pt' ? 'Copiado' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Mail className="w-3.5 h-3.5" />
                  <span>E-mail</span>
                </>
              )}
            </button>
          )}
        </div>
      </motion.article>
    );
  };

  return (
    <section id="equipe" className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Centered Header + Clean Pill Tabs */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="inline-block px-4 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
            {lang === 'pt' ? 'Nossa Equipe' : 'Our Team'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {lang === 'pt' ? 'Quem faz o LAR acontecer' : 'The people behind LAR'}
          </h2>

          <div className="inline-flex p-1.5 rounded-full bg-white border border-slate-200 shadow-xs mt-2">
            {(
              [
                { id: 'all', pt: 'Todos', en: 'Everyone' },
                { id: 'professor', pt: 'Professores', en: 'Professors' },
                { id: 'student', pt: 'Alunas & Pesquisa', en: 'Students' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'text-slate-600 hover:text-blue-700'
                }`}
              >
                {lang === 'pt' ? tab.pt : tab.en}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-12"
          >
            {(filter === 'all' || filter === 'professor') && (
              <div className="space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-blue-700" />
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {lang === 'pt' ? 'Professores Orientadores' : 'Faculty Advisors'}
                  </h3>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {professors.map((prof) => renderCard(prof))}
                </div>
              </div>
            )}

            {(filter === 'all' || filter === 'student') && (
              <div className="space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {lang === 'pt' ? 'Equipe de Alunas & Pesquisadoras' : 'Student Researchers'}
                  </h3>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {students.map((stu) => renderCard(stu))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
