import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { projectCategories, projects, type Project } from '@/data/projects';
import { SectionHeading } from './ui/SectionHeading';

type Filter = 'Tous' | (typeof projectCategories)[number];
const filters: Filter[] = ['Tous', ...projectCategories];

/** Projects — frame Figma "Projects" : filtres + grille de 6 projets. */
export function Projects() {
  const [filter, setFilter] = useState<Filter>('Tous');
  const visible = useMemo(
    () => (filter === 'Tous' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="travaux" aria-labelledby="travaux-title" className="section">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="travaux-title"
            eyebrow="Portfolio"
            title="Mes travaux"
            description="Une sélection de projets récents en branding, web et design d’interfaces."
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
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

/** Carte projet : zoom de l'image + voile orange au survol. */
function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative overflow-hidden rounded-panel bg-card shadow-soft transition-shadow duration-500 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={project.image}
          alt={`Aperçu du projet ${project.title}`}
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* Voile orange */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">
          {project.category}
        </span>
      </div>
      <div className="flex items-start justify-between gap-4 p-6">
        <div>
          <h3 className="font-display text-2xl uppercase tracking-wide text-ink">{project.title}</h3>
          <p className="mt-1 text-sm text-ink/65">{project.description}</p>
        </div>
      </div>
      <div className="px-6 pb-6">
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-ink after:absolute after:inset-0 after:content-['']"
            aria-label={`Voir le projet ${project.title} (nouvel onglet)`}
          >
            Voir le projet
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink/60 ring-1 ring-ink/10">
            <Clock className="h-3.5 w-3.5 text-brand-dark" aria-hidden="true" />
            Bientôt en ligne
          </span>
        )}
      </div>
    </article>
  );
}
