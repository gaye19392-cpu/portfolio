import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** Id du titre, référencé par aria-labelledby sur la section. */
  id: string;
  description?: string;
  align?: 'left' | 'center';
  /** Variante claire pour les fonds sombres / orange. */
  tone?: 'dark' | 'light';
}

/** En-tête de section réutilisable : sur-titre + grand titre Anton + description. */
export function SectionHeading({
  eyebrow,
  title,
  id,
  description,
  align = 'left',
  tone = 'dark',
}: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <Reveal className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`eyebrow ${tone === 'light' ? '!text-ink/80' : ''}`}>
        <span aria-hidden="true" className="mr-2 inline-block h-2 w-2 rounded-full bg-brand align-middle" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`heading-display mt-4 text-5xl sm:text-6xl lg:text-7xl ${tone === 'light' ? 'text-ink' : 'text-ink'}`}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">{description}</p>
      )}
    </Reveal>
  );
}
