import { motion } from 'framer-motion';
import { softSkills, techSkills, tools } from '@/data/skills';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

/**
 * Skills — frame Figma "Skills". Trois blocs :
 *  A) barres de progression animées au scroll
 *  B) badges d'outils avec logos
 *  C) cartes soft skills
 * Données : src/data/skills.ts
 */
export function Skills() {
  return (
    <section id="competences" aria-labelledby="skills-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="skills-title"
          eyebrow="Savoir-faire"
          title="Compétences"
          description="Un profil hybride entre design et développement, pour des projets cohérents de bout en bout."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* A) Compétences techniques */}
          <Reveal className="rounded-panel bg-card p-6 sm:p-10">
            <h3 className="font-display text-3xl uppercase tracking-wide">Techniques &amp; créatives</h3>
            <ul className="mt-8 space-y-6">
              {techSkills.map((skill, i) => (
                <li key={skill.name}>
                  <div className="flex items-baseline justify-between gap-4 text-sm font-semibold">
                    <span id={`skill-${i}`}>{skill.name}</span>
                    <span className="tabular-nums text-brand-dark">{skill.level}%</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-labelledby={`skill-${i}`}
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-2 h-3 overflow-hidden rounded-full bg-white"
                  >
                    <motion.div
                      className="relative h-full rounded-full bg-gradient-to-r from-brand-dark to-brand shadow-[0_0_14px_rgba(255,159,28,0.6)]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 1.3, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="flex flex-col gap-8">
            {/* B) Outils */}
            <Reveal delay={0.1} className="rounded-panel bg-ink p-6 text-white sm:p-10">
              <h3 className="font-display text-3xl uppercase tracking-wide">Outils maîtrisés</h3>
              <ul className="mt-6 flex flex-wrap gap-3">
                {tools.map(({ name, icon: Icon, color }) => (
                  <li
                    key={name}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-4 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-card">
                      <Icon className="h-[18px] w-[18px]" style={{ color }} aria-hidden="true" />
                    </span>
                    {name}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* C) Soft skills */}
            <Reveal delay={0.2}>
              <h3 className="font-display text-3xl uppercase tracking-wide">Soft skills</h3>
              <ul className="mt-6 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                {softSkills.map(({ name, description, icon: Icon }) => (
                  <li
                    key={name}
                    className="group rounded-card border border-ink/5 bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/40"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/15 text-brand-dark transition-colors group-hover:bg-brand group-hover:text-ink">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-3 text-sm font-semibold">{name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink/60">{description}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
