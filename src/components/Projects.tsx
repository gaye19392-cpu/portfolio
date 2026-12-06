import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { projectCategories, projects, type Project } from '@/data/projects';
import { ProjectModal } from './ProjectModal';
import { SectionHeading } from './ui/SectionHeading';

type Filter = 'Tous' | (typeof projectCategories)[number];
const filters: Filter[] = ['Tous', ...projectCategories];

/** Projects — frame Figma "Projects" : filtres + grille de projets + étude de cas en fenêtre. */
export function Projects() {
  const [filter, setFilter] = useState<Filter>('Tous');
  const [open, setOpen] = useState<Project | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const visible = useMemo(
    () => (filter === 'Tous' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  const openProject = (project: Project, trigger: HTMLButtonElement) => {
    lastTrigger.current = trigger;
    setOpen(project);
  };
  const close = () => {
    setOpen(null);
    // Rend le focus au bouton qui a ouvert la fenêtre (navigation clavier).
    requestAnimationFrame(() => lastTrigger.current?.focus());
  };

  return (
    <section id="travaux" aria-labelledby="travaux-title" className="section">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="travaux-title"
            eyebrow="Portfolio"
            title="Mes travaux"
            description="Des projets conceptuels en branding, web, UI/UX et réseaux sociaux, conçus de A à Z pour montrer ma façon de travailler."
          />

          {/* Filtres */}
          <div role="group" aria-label="Filtrer les projets par catégorie" className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const selected = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    selected ? 'bg-ink text-white shadow-soft' : 'bg-card text-ink/70 hover:bg-brand/20 hover:text-ink'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        <motion.ul layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} onOpen={openProject} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <ProjectModal project={open} onClose={close} />
    </section>
  );
}

/** Carte projet : zoom de l'image + voile orange au survol ; toute la carte ouvre l'étude de cas. */
function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project, trigger: HTMLButtonElement) => void;
}) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-panel bg-card shadow-soft transition-shadow duration-500 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={project.cover.src}
          alt={project.cover.alt}
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">
            {project.category}
          </span>
          {project.liveUrl && (
            <span className="inline-flex items-center gap-1 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" /> En ligne
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl uppercase tracking-wide text-ink">{project.title}</h3>
        <p className="mt-1 text-sm text-ink/65">{project.summary}</p>
        {project.concept && (
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-ink/50">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Projet conceptuel · {project.year}
          </p>
        )}
        <button
          type="button"
          onClick={(e) => onOpen(project, e.currentTarget)}
          aria-haspopup="dialog"
          aria-label={`Voir le projet ${project.title}`}
          className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold uppercase tracking-wider text-ink after:absolute after:inset-0 after:content-['']"
        >
          Voir le projet
          <span className="grid h-8 w-8 place-items-center rounded-full bg-brand transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
      </div>
    </article>
  );
}
