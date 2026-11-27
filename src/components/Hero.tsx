import { motion } from 'framer-motion';
import { ArrowUpRight, Quote } from 'lucide-react';
import portrait from '@/assets/images/portrait-cutout.webp';
import avatar1 from '@/assets/images/avatar-1.webp';
import avatar2 from '@/assets/images/avatar-2.webp';
import avatar3 from '@/assets/images/avatar-3.webp';
import avatar4 from '@/assets/images/avatar-4.webp';
import { heroTestimonial } from '@/data/testimonials';
import { site } from '@/data/site';

const trustAvatars = [avatar1, avatar2, avatar3, avatar4];
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Hero — frame Figma "Hero".
 * Grande carte arrondie en deux parties :
 *  - gauche : dégradé orange foncé + cercles flous, titre CREATE, CTA, preuve sociale
 *  - centre : photo détourée qui chevauche les deux parties
 *  - droite : panneau blanc (disponibilité + témoignage)
 * Mobile : colonne (texte au-dessus, photo au centre, panneau en dessous).
 */
export function Hero() {
  return (
    <section id="accueil" aria-labelledby="hero-title" className="pt-[calc(var(--nav-height)+0.5rem)]">
      <div className="container-page">
        <div className="relative grid overflow-hidden rounded-hero bg-card shadow-lift lg:min-h-[640px] lg:grid-cols-[1.25fr_1fr]">
          {/* ---------- Partie gauche : dégradé ---------- */}
          <div className="relative isolate overflow-hidden bg-hero-gradient px-6 pb-0 pt-10 text-white sm:px-10 sm:pt-14 lg:rounded-r-[40px] lg:px-14 lg:py-14">
            {/* Cercles lumineux flous */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -left-16 -top-20 h-72 w-72 rounded-full bg-brand/50 blur-3xl motion-safe:animate-[pulse_7s_ease-in-out_infinite]" />
              <div className="absolute bottom-10 right-[-10%] h-80 w-80 rounded-full bg-[#FF6B1C]/40 blur-3xl" />
              <div className="absolute left-1/3 top-1/2 h-40 w-40 rounded-full bg-[#FFD08A]/25 blur-2xl" />
            </div>

            <div className="relative flex flex-col lg:h-full">
              <motion.h1
                id="hero-title"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease }}
                className="heading-display text-[clamp(4.5rem,19vw,11.5rem)] leading-[0.82] drop-shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
              >
                Create
                <span className="sr-only"> — {site.name}, {site.role}</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease }}
                className="mt-5 max-w-[22rem] text-lg font-medium leading-snug text-white/90 sm:text-xl"
              >
                Des designs qui inspirent.
                <br />
                Des idées qui connectent.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease }}
                className="mt-8"
              >
                <a
                  href="#travaux"
                  className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-7 pr-2 text-sm font-bold uppercase tracking-wider text-ink shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-lg"
                >
                  Voir mes travaux
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-brand transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </a>
              </motion.div>

              {/* Preuve sociale (desktop : en bas à gauche) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-10 hidden items-center gap-4 lg:mt-auto lg:flex"
              >
                <TrustAvatars />
              </motion.div>
            </div>

            {/* Photo — mobile/tablette : centrée sous le texte */}
            <div className="relative mx-auto mt-6 w-[78%] max-w-sm lg:hidden">
              <PortraitGlow />
              <img
                src={portrait}
                alt={`Portrait de ${site.name}`}
                width={800}
                height={1000}
                fetchPriority="high"
                className="relative z-10 w-full"
              />
            </div>
          </div>

          {/* ---------- Photo détourée — desktop : chevauche les deux parties ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="pointer-events-none absolute bottom-0 left-[44%] z-20 hidden w-[34%] max-w-[440px] -translate-x-1/2 lg:block"
          >
            <PortraitGlow />
            <img
              src={portrait}
              alt={`Portrait de ${site.name}`}
              width={800}
              height={1000}
              fetchPriority="high"
              className="relative w-full drop-shadow-[0_30px_40px_rgba(42,14,2,0.35)]"
            />
          </motion.div>

          {/* ---------- Partie droite : panneau blanc ---------- */}
          <div className="relative z-30 flex flex-col gap-8 bg-card p-6 sm:p-10 lg:z-10 lg:bg-transparent lg:p-8 lg:pl-[18%]">
            <div className="rounded-panel bg-white p-6 shadow-soft lg:ml-auto lg:max-w-[260px] lg:self-end">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-dark">
                Disponible pour
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
                </span>
              </p>
              <p className="mt-2 font-display text-3xl uppercase leading-none text-ink">Projets freelance</p>
              <p className="mt-3 text-sm text-ink/65">Branding, UI/UX et sites web sur mesure.</p>
            </div>

            {/* Preuve sociale — mobile */}
            <div className="flex items-center gap-4 lg:hidden">
              <TrustAvatars dark />
            </div>

            {/* Carte témoignage */}
            <figure className="mt-auto rounded-panel bg-white p-6 shadow-soft lg:ml-auto lg:max-w-[300px] lg:bg-card lg:shadow-none lg:ring-1 lg:ring-ink/5">
              <Quote className="h-8 w-8 fill-brand text-brand" aria-hidden="true" />
              <blockquote className="mt-3 text-sm leading-relaxed text-ink/80">
                “{heroTestimonial.quote.split('.')[0]}.”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <img
                  src={heroTestimonial.photo}
                  alt={heroTestimonial.name}
                  width={44}
                  height={44}
                  loading="lazy"
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-white"
                />
                <div>
                  <p className="text-sm font-semibold text-ink">{heroTestimonial.name}</p>
                  <p className="text-xs text-ink/60">{heroTestimonial.role}</p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 4 avatars + pastille "+12" + "Ils me font confiance." */
function TrustAvatars({ dark = false }: { dark?: boolean }) {
  const ring = dark ? 'ring-card' : 'ring-[#8a3009]';
  return (
    <>
      <div className="flex -space-x-3">
        {trustAvatars.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`Client ${i + 1}`}
            width={44}
            height={44}
            className={`h-11 w-11 rounded-full object-cover ring-[3px] ${ring}`}
          />
        ))}
        <span
          className={`grid h-11 w-11 place-items-center rounded-full bg-brand text-sm font-bold text-ink ring-[3px] ${ring}`}
        >
          +12
        </span>
      </div>
      <p className={`text-sm font-medium ${dark ? 'text-ink/80' : 'text-white/85'}`}>
        Ils me font
        <br />
        confiance.
      </p>
    </>
  );
}

/** Halo orange derrière la photo (éclairage latéral). */
function PortraitGlow() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="absolute bottom-[10%] left-[-10%] h-[70%] w-[60%] rounded-full bg-brand/70 blur-3xl" />
      <div className="absolute bottom-0 left-1/2 h-[55%] w-[85%] -translate-x-1/2 rounded-full bg-[#FFB347]/35 blur-3xl" />
    </div>
  );
}
