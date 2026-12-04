import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Layers, FolderGit2 } from 'lucide-react';
import { REPOSITORIES, RepoItem, Language, tr } from '../data/larData';

interface EcosystemSectionProps {
  lang: Language;
}

const ZONE_FILTERS: { id: RepoItem['zone']; pt: string; en: string }[] = [
  { id: 'all', pt: 'Todos os Módulos', en: 'All Modules' },
  { id: 'core', pt: 'Orquestrador', en: 'Orchestrator' },
  { id: 'ihr', pt: 'IHR & Voz', en: 'HRI & Voice' },
  { id: 'ai', pt: 'IA & SLAM', en: 'AI & SLAM' },
  { id: 'hw', pt: 'Hardware & Firmware', en: 'Hardware & Firmware' },
  { id: 'edu', pt: 'Jogos & Inclusão', en: 'Games & Inclusion' },
];

export const EcosystemSection: React.FC<EcosystemSectionProps> = ({ lang }) => {
  const [zone, setZone] = useState<RepoItem['zone']>('all');

  const filtered = zone === 'all' ? REPOSITORIES : REPOSITORIES.filter((r) => r.zone === zone);

  return (
    <section id="ecossistema" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-semibold">
              <Layers className="w-3.5 h-3.5" />
              <span>03 // {lang === 'pt' ? 'ECOSSISTEMA ROBOLDO-UERN' : 'ROBOLDO-UERN ECOSYSTEM'}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              {lang === 'pt'
                ? 'Arquitetura modular aberta no GitHub'
                : 'Modular open-source architecture on GitHub'}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300">
              {lang === 'pt'
                ? 'Nossos projetos vivem na organização oficial ROBOLDO-UERN, organizados em subsistemas especializados integrados por CI/CD.'
                : 'Our engineering work lives inside the official ROBOLDO-UERN GitHub organization across specialized subsystems.'}
            </p>
          </div>

          <a
            href="https://github.com/ROBOLDO-UERN"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:opacity-90 transition-opacity"
          >
            <Github className="w-4 h-4" />
            <span>{lang === 'pt' ? 'Ver Organização Completa' : 'View Full Organization'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {ZONE_FILTERS.map((f) => {
            const active = zone === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setZone(f.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/25'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40'
                }`}
              >
                {lang === 'pt' ? f.pt : f.en}
              </button>
            );
          })}
        </div>

        {/* Repo Cards Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((repo) => (
              <motion.div
                layout
                key={repo.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                className="p-5 rounded-2xl bg-white dark:bg-[#0a1522] border border-slate-200/90 dark:border-slate-800/90 hover:border-cyan-500/50 dark:hover:border-cyan-400/40 flex flex-col justify-between gap-4 shadow-xs hover:shadow-lg transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                      <FolderGit2 className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
                      {tr(repo.zoneBadge, lang)}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                      {repo.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {tr(repo.description, lang)}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                  <div className="flex flex-wrap gap-1">
                    {repo.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/8 text-cyan-700 dark:text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-xs font-semibold">
                    <a
                      href={repo.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Repo</span>
                    </a>
                    {repo.liveUrl && (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-600 dark:text-cyan-400 hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Demo Web</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
