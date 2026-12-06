import { FaBehance, FaDribbble, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';
import type { IconType } from 'react-icons';
import { site } from '@/data/site';

const items: { key: keyof typeof site.socials; label: string; icon: IconType }[] = [
  { key: 'linkedin', label: 'LinkedIn', icon: FaLinkedinIn },
  { key: 'instagram', label: 'Instagram', icon: FaInstagram },
  { key: 'behance', label: 'Behance', icon: FaBehance },
  { key: 'dribbble', label: 'Dribbble', icon: FaDribbble },
  { key: 'github', label: 'GitHub', icon: FaGithub },
];

/** Icônes de réseaux sociaux (liens définis dans src/data/site.ts ; un lien vide masque l'icône). */
export function SocialLinks({ className = '', itemClassName = '' }: { className?: string; itemClassName?: string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {items.filter(({ key }) => site.socials[key]).map(({ key, label, icon: Icon }) => (
        <li key={key}>
          <a
            href={site.socials[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (nouvel onglet)`}
            className={`grid h-11 w-11 place-items-center rounded-full transition-all duration-300 hover:-translate-y-0.5 ${itemClassName}`}
          >
            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
