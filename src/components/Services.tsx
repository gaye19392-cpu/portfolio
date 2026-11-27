import { Check } from 'lucide-react';
import { services } from '@/data/services';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

/** Services — frame Figma "Services" : 4 cartes qui se soulèvent au survol. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section bg-card">
      <div className="container-page">
        <SectionHeading
          id="services-title"
          eyebrow="Ce que je propose"
          title="Services"
          align="center"
          description="Des prestations claires, pensées pour faire grandir votre activité."
        />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, description, icon: Icon, features }, i) => (
            <Reveal key={title} delay={i * 0.08} className="h-full">
              <li className="group relative flex h-full flex-col overflow-hidden rounded-panel bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-lift">
                <div
                  aria-hidden="true"
                  className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand/0 blur-2xl transition-colors duration-500 group-hover:bg-brand/40"
                />
                <span className="font-display text-sm text-ink/30">0{i + 1}</span>
                <span className="mt-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand text-ink shadow-glow transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-2xl uppercase leading-tight tracking-wide">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{description}</p>
                <ul className="mt-6 space-y-2 border-t border-ink/10 pt-5">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm font-medium text-ink/80">
                      <Check className="h-4 w-4 text-brand-dark" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
