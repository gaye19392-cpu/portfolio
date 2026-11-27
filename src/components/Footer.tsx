import { ArrowUp } from 'lucide-react';
import { navLinks, site } from '@/data/site';
import { SocialLinks } from './SocialLinks';

/** Footer — frame Figma "Footer". */
export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-page py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <a href="#accueil" className="font-display text-4xl uppercase tracking-wide">
              {site.shortName}
              <span className="text-brand">.</span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-white/65">{site.role}. Des designs qui inspirent, des idées qui connectent.</p>
          </div>
          <nav aria-label="Liens rapides">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-3">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-sm font-medium text-white/75 transition-colors hover:text-brand">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinks itemClassName="bg-white/10 text-white hover:bg-brand hover:text-ink" />
        </div>
        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-white/60">© 2026 Xavier Gaye. Tous droits réservés.</p>
          <a
            href="#accueil"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/80 hover:text-brand"
          >
            Haut de page <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
