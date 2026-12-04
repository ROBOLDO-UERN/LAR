import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  Sparkles,
  Github,
  ExternalLink,
  Mail,
  Check,
  Copy,
  Users,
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
    setTimeout(() => setCopiedEmail(null), 2200);
  };

  const renderCard = (member: TeamMember, idx: number) => {
    const isProf = member.group === 'professor';
    return (
      <motion.article
        layout
        key={member.id}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ delay: idx * 0.07 }}
        className="group relative rounded-3xl p-6 bg-white dark:bg-[#0b1724] border border-slate-200/90 dark:border-slate-800/90 hover:border-cyan-500/50 dark:hover:border-cyan-400/45 shadow-sm hover:shadow-xl hover:shadow-cyan-950/10 dark:hover:shadow-cyan-950/40 transition-all flex flex-col justify-between overflow-hidden"
      >
        {/* Top Accent Line */}
        <div
          className="absolute top-0 inset-x-0 h-1 opacity-85 group-hover:opacity-100 transition-opacity"
          style={{
            background: `linear-gradient(90deg, ${member.accentFrom}, ${member.accentTo})`,
          }}
        />

        <div className="space-y-4">
          {/* Avatar Badge + Role */}
          <div className="flex items-start gap-4">
            <div
              className="w-15 h-15 rounded-2xl p-[2px] shrink-0 shadow-md group-hover:scale-105 transition-transform"
              style={{
                background: `linear-gradient(135deg, ${member.accentFrom}, ${member.accentTo})`,
              }}
            >
              <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-25"
                  style={{
                    background: `radial-gradient(circle at 30% 25%, ${member.accentFrom}, transparent 70%)`,
                  }}
                />
                <span className="font-display font-bold text-lg tracking-wider text-white relative z-10">
                  {member.initials}
                </span>
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20 mb-1">
                {isProf ? <GraduationCap className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                {tr(member.roleBadge, lang)}
              </span>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white leading-tight">
                {member.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                {member.fullName}
              </p>
            </div>
          </div>

          {/* Academic Credential */}
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200/70 dark:border-slate-800/80 space-y-1">
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-snug">
              {tr(member.title, lang)}
            </div>
            <div className="text-[11px] text-cyan-700 dark:text-cyan-300/90 font-medium leading-snug">
              {tr(member.degree, lang)}
            </div>
          </div>

          {/* Bio */}
          <p className="text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed">
            {tr(member.bio, lang)}
          </p>

          {/* Specialties */}
          <div className="flex flex-wrap gap-1.5">
            {member.specialties.map((spec, i) => (
              <span
                key={i}
                className="text-[11px] font-medium px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-800"
              >
                {tr(spec, lang)}
              </span>
            ))}
          </div>
        </div>

        {/* Links Footer */}
        <div className="pt-4 mt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {member.links
              .filter((l) => l.kind !== 'email')
              .map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-900 hover:bg-cyan-500/15 text-slate-700 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-cyan-300 border border-slate-200/80 dark:border-slate-800 transition-colors"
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
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 border border-transparent hover:border-slate-200 dark:hover:border-slate-800 transition-colors cursor-pointer"
              title={lang === 'pt' ? 'Copiar e-mail institucional' : 'Copy institutional email'}
            >
              {copiedEmail === member.email ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {lang === 'pt' ? 'Copiado!' : 'Copied!'}
                  </span>
                </>
              ) : (
                <>
                  <Mail className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                  <Copy className="w-3 h-3 opacity-60" />
                </>
              )}
            </button>
          )}
        </div>
      </motion.article>
    );
  };

  return (
    <section
      id="equipe"
      className="py-20 lg:py-28 relative bg-slate-100/60 dark:bg-[#08121c]/70 border-y border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading + Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-700 dark:text-cyan-300 font-mono text-xs font-semibold">
              <Users className="w-3.5 h-3.5" />
              <span>04 // {lang === 'pt' ? 'NOSSA EQUIPE' : 'OUR TEAM'}</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              {lang === 'pt'
                ? 'Mentes que constroem o LAR todos os dias'
                : 'The minds building LAR every day'}
            </h2>

            <p className="text-base text-slate-600 dark:text-slate-300">
              {lang === 'pt'
                ? 'Sinergia entre professores doutores orientadores e pesquisadoras discentes conduzindo ciência aberta na UERN.'
                : 'Synergy between faculty advisors and student researchers driving open science at UERN.'}
            </p>
          </div>

          {/* Filter Switch */}
          <div className="inline-flex self-start p-1 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
            {(
              [
                { id: 'all', pt: 'Toda a Equipe (6)', en: 'Full Team (6)' },
                { id: 'professor', pt: 'Professores (3)', en: 'Faculty (3)' },
                { id: 'student', pt: 'Alunas & Pesquisa (3)', en: 'Students (3)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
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
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="space-y-12"
          >
            {(filter === 'all' || filter === 'professor') && (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {lang === 'pt' ? 'Equipe de Professores' : 'Faculty & Advisors'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'pt'
                        ? 'Coordenação científica, orientação acadêmica e liderança de linhas de pesquisa'
                        : 'Scientific coordination, academic mentoring, and research leadership'}
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {professors.map((prof, idx) => renderCard(prof, idx))}
                </div>
              </div>
            )}

            {(filter === 'all' || filter === 'student') && (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-teal-500/15 text-teal-700 dark:text-teal-300">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {lang === 'pt' ? 'Equipe de Alunas & Pesquisadoras' : 'Student Researchers'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'pt'
                        ? 'Protagonismo estudantil no desenvolvimento de hardware, IA, artigos e extensão'
                        : 'Student leadership in hardware prototyping, AI, scientific publishing, and outreach'}
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {students.map((stu, idx) => renderCard(stu, idx))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
