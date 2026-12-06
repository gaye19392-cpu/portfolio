import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { Project } from '@/data/projects';

/**
 * Étude de cas d'un projet, en fenêtre plein écran.
 * Accessibilité : role="dialog", fermeture avec Échap ou clic sur le fond,
 * focus placé sur le bouton Fermer et piégé dans la fenêtre, scroll de la page bloqué.
 */
export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // Piège à focus : Tab reste dans la fenêtre
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>('a[href], button');
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-[70] overflow-y-auto bg-ink/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <div className="flex min-h-full items-start justify-center p-3 sm:p-6 lg:p-10" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-title"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-5xl overflow-hidden rounded-hero bg-white shadow-lift"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Fermer l’étude de cas"
                className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-soft backdrop-blur transition-colors hover:bg-brand"
              >
                <X className="h-5 w-5" />
              </button>

              <img
                src={project.cover.src}
                alt={project.cover.alt}
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
              />

              <div className="p-6 sm:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-brand/20 px-3 py-1 text-ink">{project.category}</span>
                  <span className="rounded-full bg-card px-3 py-1 text-ink/70">{project.year}</span>
                  {project.concept && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-card px-3 py-1 text-ink/70">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Projet conceptuel
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                  <div>
                    <h2 id="project-title" className="heading-display text-5xl sm:text-6xl">
                      {project.title}
                    </h2>
                    <p className="mt-3 max-w-xl text-lg text-ink/70">{project.summary}</p>
                  </div>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">
                      {project.liveLabel ?? 'Voir en ligne'} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="mt-10 grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="eyebrow">Le besoin</h3>
                    <p className="mt-3 leading-relaxed text-ink/80">{project.brief}</p>
                  </div>
                  <div>
                    <h3 className="eyebrow">Ma réponse</h3>
                    <p className="mt-3 leading-relaxed text-ink/80">{project.solution}</p>
                  </div>
                </div>

                <div className="mt-10 grid gap-6 rounded-panel bg-card p-6 sm:p-8 md:grid-cols-[1.4fr_1fr]">
                  <div>
                    <h3 className="font-display text-2xl uppercase tracking-wide">Points clés</h3>
                    <ul className="mt-4 space-y-2.5">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex gap-2.5 text-sm text-ink/80">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark" aria-hidden="true" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <dl className="space-y-5">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-widest text-ink/50">Livrables</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {project.deliverables.map((d) => (
                          <span key={d} className="rounded-full bg-white px-3 py-1 text-xs font-semibold">{d}</span>
                        ))}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-widest text-ink/50">Outils</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {project.tools.map((t) => (
                          <span key={t} className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">{t}</span>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-10 space-y-6">
                  {project.gallery.map((g) => (
                    <figure key={g.src}>
                      <img
                        src={g.src}
                        alt={g.alt}
                        width={1600}
                        height={1000}
                        loading="lazy"
                        decoding="async"
                        className="w-full rounded-panel"
                      />
                      <figcaption className="mt-2 text-sm text-ink/55">{g.alt}</figcaption>
                    </figure>
                  ))}
                </div>

                {project.concept && (
                  <p className="mt-10 rounded-card border border-dashed border-ink/15 p-4 text-sm text-ink/60">
                    Projet conceptuel : la marque et le client sont imaginaires. Le travail de conception, les visuels et le code sont
                    réels et réalisés par moi.
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
