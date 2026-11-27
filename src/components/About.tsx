import { Download } from 'lucide-react';
import aboutPhoto from '@/assets/images/about-photo.webp';
import { site } from '@/data/site';
import { AnimatedCounter } from './ui/AnimatedCounter';
import { Reveal } from './ui/Reveal';

/** Chiffres clés — à faire évoluer avec vos projets et clients. */
const stats = [
  { value: 8, suffix: '', label: 'outils maîtrisés' },
  { value: 4, suffix: '', label: 'services proposés' },
  { value: 100, suffix: '%', label: 'projets sur mesure' },
];

/** About — frame Figma "About" : photo à gauche, texte + chiffres à droite. */
export function About() {
  return (
    <section id="a-propos" aria-labelledby="about-title" className="section overflow-hidden bg-card">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div aria-hidden="true" className="absolute -inset-4 -z-0 rotate-3 rounded-[32px] bg-brand/80" />
          <img
            src={aboutPhoto}
            alt={`Portrait de ${site.name} en costume`}
            width={800}
            height={1000}
            loading="lazy"
            className="relative aspect-[4/5] w-full rounded-[28px] object-cover object-top shadow-lift"
          />
          <div className="absolute -bottom-6 -right-2 rounded-panel bg-white px-5 py-4 shadow-lift sm:-right-8">
            <p className="font-display text-3xl leading-none text-ink">Dakar 🇸🇳</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-widest text-ink/60">Remote worldwide</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">
              <span aria-hidden="true" className="mr-2 inline-block h-2 w-2 rounded-full bg-brand align-middle" />
              À propos
            </p>
            <h2 id="about-title" className="heading-display mt-4 !leading-[1.02] text-5xl sm:text-6xl lg:text-7xl">
              Designer &amp; <span className="text-brand-dark">créateur</span> d’expériences
            </h2>
          </Reveal>
          {/* Texte de présentation — modifiable librement */}
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              Je m’appelle <strong className="font-semibold text-ink">Xavier Gaye</strong>, étudiant en licence
              informatique, designer UI/UX et développeur web basé à Dakar. Je conçois des identités visuelles, des interfaces et des sites web qui allient
              esthétique, clarté et efficacité.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">
              Ma force : maîtriser toute la chaîne, de l’idée à la mise en ligne. Je pars des besoins de mes clients,
              je dessine les maquettes sur Figma, puis je les transforme en sites rapides et responsives avec React et
              Tailwind CSS.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">
              Curieux et rigoureux, je me forme en continu aux nouvelles tendances du design et du web, avec une
              conviction : un bon design ne se contente pas d’être beau, il doit servir un objectif.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-3 gap-3 sm:gap-6">
              {stats.map((s) => (
                <div key={s.label} className="rounded-panel bg-white p-4 shadow-soft sm:p-6">
                  <dd className="font-display text-4xl text-ink sm:text-5xl">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </dd>
                  <dt className="mt-1 text-xs font-medium leading-snug text-ink/65 sm:text-sm">{s.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-4">
            <a href={site.cvUrl} download className="btn-primary">
              <Download className="h-4 w-4" aria-hidden="true" />
              Télécharger mon CV
            </a>
            <a href="#contact" className="btn-ghost">
              Discutons
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
