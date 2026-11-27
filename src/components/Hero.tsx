import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import portrait from '@/assets/images/portrait-cutout.webp';
import { services } from '@/data/services';
import { site } from '@/data/site';

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Hero — frame Figma "Hero".
 * Grande carte arrondie en deux parties :
 *  - gauche : dégradé orange foncé + cercles flous, titre CREATE, CTA, localisation
 *  - centre : photo détourée qui chevauche les deux parties
 *  - droite : panneau clair (disponibilité + services + contact WhatsApp)
 * Mobile : colonne (texte au-dessus, photo au centre, panneau en dessous).
 */
export function Hero() {
  return (
    <section id="accueil" aria-labelledby="hero-title" className="pt-[calc(var(--nav-height)+0.5rem)]">
      <div className="container-page">
        <div className="relative grid overflow-hidden rounded-hero bg-card shadow-lift lg:h-[660px] lg:grid-cols-[1.25fr_1fr]">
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

              {/* Identité (desktop : en bas à gauche) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-10 hidden lg:mt-auto lg:block"
              >
                <Identity />
              </motion.div>
            </div>

            {/* Photo — mobile/tablette : centrée sous le texte */}
            <div className="relative mx-auto mt-8 w-[72%] max-w-[320px] lg:hidden">
              <PortraitGlow />
              <img
                src={portrait}
                alt={`Portrait de ${site.name}`}
                width={448}
                height={805}
                fetchPriority="high"
                className="relative z-10 w-full"
              />
            </div>
          </div>

          {/* ---------- Photo détourée — desktop : chevauche les deux parties ---------- */}
          {/* Le div positionne (translate) ; motion.div anime — séparés pour que l'animation n'écrase pas le centrage. */}
          <div className="pointer-events-none absolute bottom-0 left-1/2 z-20 hidden h-[80%] -translate-x-1/2 lg:block xl:h-[90%]">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease }}
              className="relative h-full"
            >
              <PortraitGlow />
              <img
                src={portrait}
                alt={`Portrait de ${site.name}`}
                width={448}
                height={805}
                fetchPriority="high"
                className="relative h-full w-auto drop-shadow-[0_30px_40px_rgba(42,14,2,0.35)]"
              />
            </motion.div>
          </div>

          {/* ---------- Partie droite : panneau clair ---------- */}
          <div className="relative z-30 flex flex-col gap-6 bg-card p-6 sm:p-10 lg:z-10 lg:bg-transparent lg:p-8 lg:pl-[22%]">
            {/* Identité — mobile */}
            <div className="lg:hidden">
              <Identity dark />
            </div>

            <div className="rounded-panel bg-white p-6 shadow-soft lg:ml-auto lg:w-full lg:max-w-[270px]">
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

            {/* Services + contact rapide */}
            <div className="mt-auto rounded-panel bg-white p-6 shadow-soft lg:ml-auto lg:w-full lg:max-w-[300px] lg:bg-card lg:shadow-none lg:ring-1 lg:ring-ink/5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/50">Ce que je fais</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {services.map((s) => (
                  <li key={s.title} className="rounded-full bg-brand/15 px-3 py-1.5 text-xs font-semibold text-ink">
                    {s.title}
                  </li>
                ))}
              </ul>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#25D366]">
                  <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                </span>
                Parlons de votre projet
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Nom, métier et localisation. */
function Identity({ dark = false }: { dark?: boolean }) {
  return (
    <div className={dark ? 'text-ink' : 'text-white'}>
      <p className="font-display text-2xl uppercase tracking-wide">{site.name}</p>
      <p className={`mt-1 flex items-center gap-1.5 text-sm font-semibold ${dark ? 'text-ink/70' : 'text-white/80'}`}>
        <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
        Dakar, Sénégal
      </p>
      <p className={`mt-0.5 text-sm ${dark ? 'text-ink/70' : 'text-white/80'}`}>{site.role}</p>
    </div>
  );
}

/** Halo orange derrière la photo (éclairage latéral). */
function PortraitGlow() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="absolute bottom-[10%] left-[-15%] h-[70%] w-[60%] rounded-full bg-brand/70 blur-3xl" />
      <div className="absolute bottom-0 left-1/2 h-[55%] w-[90%] -translate-x-1/2 rounded-full bg-[#FFB347]/35 blur-3xl" />
    </div>
  );
}
