import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navLinks, site } from '@/data/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';

const sectionIds = navLinks.map((l) => l.id);

/**
 * Navbar — frame Figma "Navbar".
 * Fixe en haut, fond flou après défilement, lien actif surligné,
 * bouton hamburger rond ouvrant un menu plein écran sous 1024 px.
 */
export function Navbar() {
  const scrolled = useScrolled();
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);

  // Bloque le scroll de la page et ferme avec Échap quand le menu est ouvert.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled && !open ? 'border-b border-ink/5 bg-white/75 shadow-soft backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Navigation principale" className="container-page flex h-[var(--nav-height)] items-center justify-between">
        <a
          href="#accueil"
          className="relative z-[60] font-display text-3xl uppercase tracking-wide text-ink"
          onClick={() => setOpen(false)}
        >
          {site.shortName}
          <span className="text-brand">.</span>
        </a>

        {/* Liens desktop */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${
                    isActive ? 'text-ink' : 'text-ink/60 hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-brand/20"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#contact" className="btn-primary hidden !px-5 !py-2.5 lg:inline-flex">
            Me contacter <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          {/* Hamburger rond */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            className={`relative z-[60] grid h-12 w-12 place-items-center rounded-full transition-colors lg:hidden ${
              open ? 'bg-white text-ink' : 'bg-ink text-white hover:bg-brand hover:text-ink'
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Menu plein écran (mobile / tablette) */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 38px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 38px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 38px)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-hero-gradient lg:hidden"
          >
            <div aria-hidden="true" className="absolute -right-20 top-1/4 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
            <ul className="container-page relative mt-28 flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className={`heading-display block py-2 text-5xl sm:text-6xl ${
                      active === link.id ? 'text-brand' : 'text-white hover:text-brand'
                    }`}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="container-page relative mt-auto pb-10 text-white/80">
              <a href={`mailto:${site.email}`} className="block text-lg font-medium hover:text-brand">
                {site.email}
              </a>
              <a href={site.phone.href} className="mt-1 block hover:text-brand">
                {site.phone.display}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
