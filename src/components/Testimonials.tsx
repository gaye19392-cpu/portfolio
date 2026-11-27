import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { testimonials } from '@/data/testimonials';
import { SectionHeading } from './ui/SectionHeading';

const AUTOPLAY_MS = 6000;

/**
 * Testimonials — frame Figma "Testimonials".
 * Carrousel : flèches, points, défilement automatique (pause au survol / focus,
 * désactivé si prefers-reduced-motion).
 */
export function Testimonials() {
  const [[index, direction], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const count = testimonials.length;

  const go = useCallback(
    (dir: number) => setState(([i]) => [(i + dir + count) % count, dir]),
    [count],
  );

  useEffect(() => {
    if (paused || reduceMotion) return;
    const t = window.setInterval(() => go(1), AUTOPLAY_MS);
    return () => window.clearInterval(t);
  }, [paused, reduceMotion, go, index]);

  const current = testimonials[index];

  return (
    <section id="temoignages" aria-labelledby="testimonials-title" className="section overflow-hidden">
      <div className="container-page">
        <SectionHeading
          id="testimonials-title"
          eyebrow="Avis clients"
          title="Témoignages"
          align="center"
        />

        <div
          className="relative mx-auto mt-14 max-w-3xl"
          role="region"
          aria-roledescription="carrousel"
          aria-label="Avis clients"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div aria-hidden="true" className="absolute -left-10 -top-10 h-56 w-56 rounded-full bg-brand/30 blur-3xl" />

          <div className="relative min-h-[360px] sm:min-h-[300px]" aria-live={paused ? 'polite' : 'off'}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={index}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                aria-roledescription="diapositive"
                aria-label={`${index + 1} sur ${count}`}
                className="relative rounded-panel bg-card p-8 shadow-soft sm:p-12"
              >
                <Quote className="absolute right-8 top-8 h-14 w-14 fill-brand/25 text-brand/25" aria-hidden="true" />
                <div className="flex gap-1" aria-label={`Note : ${current.rating} sur 5`} role="img">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      aria-hidden="true"
                      className={`h-5 w-5 ${i < current.rating ? 'fill-brand text-brand' : 'text-ink/20'}`}
                    />
                  ))}
                </div>
                <blockquote className="mt-6 text-xl font-medium leading-relaxed text-ink sm:text-2xl">
                  “{current.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <img
                    src={current.photo}
                    alt={current.name}
                    width={56}
                    height={56}
                    loading="lazy"
                    className="h-14 w-14 rounded-full object-cover ring-4 ring-white"
                  />
                  <div>
                    <p className="font-semibold">{current.name}</p>
                    <p className="text-sm text-ink/60">{current.role}</p>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setState([i, i > index ? 1 : -1])}
                  aria-label={`Afficher l’avis de ${t.name}`}
                  aria-current={i === index ? 'true' : undefined}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    i === index ? 'w-10 bg-brand' : 'w-3 bg-ink/15 hover:bg-ink/30'
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Avis précédent"
                className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink/10 transition-colors hover:border-brand hover:bg-brand"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Avis suivant"
                className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-brand hover:text-ink"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
