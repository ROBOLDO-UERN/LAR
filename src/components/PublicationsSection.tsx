import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  ArrowUpRight,
  Github,
  MapPin,
  Rocket,
  Heart,
} from 'lucide-react';
import { PUBLICATIONS_HIGHLIGHTS, Language, tr } from '../data/larData';

interface PublicationsSectionProps {
  lang: Language;
  isDark: boolean;
}

export const PublicationsSection: React.FC<PublicationsSectionProps> = ({ lang, isDark }) => {
  return (
    <>
      <section id="publicacoes" className="py-20 lg:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 font-mono text-xs font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>05 // {lang === 'pt' ? 'PRODUÇÃO CIENTÍFICA RECENTE' : 'RECENT SCIENTIFIC OUTPUT'}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              {lang === 'pt'
                ? 'Pesquisa do LAR publicada no Brasil e no mundo'
                : 'LAR research published across leading international venues'}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300">
              {lang === 'pt'
                ? 'Resultados científicos nascidos da parceria direta entre nossos professores e estudantes em periódicos e simpósios de referência.'
                : 'Peer-reviewed studies born from direct collaboration between our professors and student researchers.'}
            </p>
          </div>

          {/* Publications Grid */}
          <div className="grid md:grid-cols-2 gap-5">
            {PUBLICATIONS_HIGHLIGHTS.map((pub, idx) => (
              <motion.a
                key={pub.id}
                href={pub.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="group p-6 rounded-2xl bg-white dark:bg-[#0a1522] border border-slate-200/90 dark:border-slate-800/90 hover:border-cyan-500/50 dark:hover:border-cyan-400/45 transition-all flex flex-col justify-between gap-4 shadow-xs hover:shadow-lg"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                        {pub.year}
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {pub.badge}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>

                  <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors leading-snug">
                    {pub.title}
                  </h3>

                  <div className="text-xs font-semibold text-teal-700 dark:text-teal-300/90">
                    {pub.venue}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tr(pub.summary, lang)}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {pub.authors}
                </div>
              </motion.a>
            ))}
          </div>

          {/* Join / Collaborate Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl p-8 sm:p-10 overflow-hidden bg-gradient-to-r from-cyan-700 via-teal-700 to-slate-900 text-white shadow-2xl"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 w-72 h-72 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-200">
                  <Rocket className="w-4 h-4" />
                  <span>
                    {lang === 'pt'
                      ? 'VENHA CONSTRUIR COM A GENTE'
                      : 'BUILD THE FUTURE WITH US'}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  {lang === 'pt'
                    ? 'Quer colaborar como estudante voluntário, bolsista ou escola parceira?'
                    : 'Want to collaborate as a student volunteer, fellow, or partner school?'}
                </h3>
                <p className="text-sm sm:text-base text-cyan-50/90 leading-relaxed">
                  {lang === 'pt'
                    ? 'Explore nossos templates oficiais em Python, IoT C/C++ e Flutter na organização ROBOLDO-UERN ou visite o LAR no Campus Avançado de Natal da UERN.'
                    : 'Explore our official Python, C/C++ IoT, and Flutter templates in the ROBOLDO-UERN organization or visit LAR at UERN’s Natal Campus.'}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href="https://github.com/ROBOLDO-UERN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-white text-slate-950 hover:bg-cyan-50 transition-colors shadow-lg"
                >
                  <Github className="w-4 h-4" />
                  <span>github.com/ROBOLDO-UERN</span>
                </a>
                <a
                  href="https://github.com/orgs/ROBOLDO-UERN/projects/6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-white/10 hover:bg-white/20 text-white border border-white/25 transition-colors"
                >
                  <span>{lang === 'pt' ? 'Painel de Projetos' : 'Project Board'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200/90 dark:border-slate-800/90 bg-white/70 dark:bg-[#050b11]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-md">
            <div className="flex items-center gap-4">
              <img
                src={isDark ? './brand/lar-wordmark-dark.png' : './brand/lar-wordmark.png'}
                alt="LAR"
                className="h-9 w-auto object-contain"
              />
              <span className="h-5 w-px bg-slate-300 dark:bg-slate-700" />
              <img
                src={isDark ? './brand/uern-logo-dark.png' : './brand/uern-logo.png'}
                alt="UERN"
                className="h-6 w-auto object-contain opacity-90"
              />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {lang === 'pt'
                ? 'Laboratório de Aprendizagem Robótica (LAR) • Departamento de Ciência da Computação (DCC) — Universidade do Estado do Rio Grande do Norte (UERN).'
                : 'Learning and Robotics Laboratory (LAR) • Department of Computer Science (DCC) — State University of Rio Grande do Norte (UERN).'}
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-cyan-500" />
              <span>Av. Dr. João Medeiros Filho, 3419 — Potengi, Natal / RN — Brasil</span>
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex flex-wrap gap-4 font-medium text-slate-700 dark:text-slate-300">
              <a href="#sobre" className="hover:text-cyan-500 transition-colors">
                {lang === 'pt' ? 'Sobre' : 'About'}
              </a>
              <a href="#focos" className="hover:text-cyan-500 transition-colors">
                {lang === 'pt' ? 'Focos' : 'Focus'}
              </a>
              <a href="#ecossistema" className="hover:text-cyan-500 transition-colors">
                {lang === 'pt' ? 'Ecossistema' : 'Ecosystem'}
              </a>
              <a href="#equipe" className="hover:text-cyan-500 transition-colors">
                {lang === 'pt' ? 'Equipe' : 'Team'}
              </a>
              <a
                href="https://github.com/ROBOLDO-UERN"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-500 transition-colors"
              >
                GitHub
              </a>
            </div>
            <p className="flex items-center gap-1">
              <span>© {new Date().getFullYear()} LAR / UERN •</span>
              <span>{lang === 'pt' ? 'Feito com' : 'Built with'}</span>
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              <span>{lang === 'pt' ? 'e Ciência Aberta' : '& Open Science'}</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
