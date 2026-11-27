/**
 * Informations globales du site (coordonnées, liens, navigation).
 * ⚠️ Modifiez ici vos liens : ils sont réutilisés dans tout le site.
 */
export const site = {
  name: 'Xavier Gaye',
  shortName: 'Xavier',
  role: 'Designer UI/UX & Développeur Web',
  email: 'xaviergaye824@gmail.com',
  whatsapp: {
    display: '+221 75 106 88 42',
    // Lien WhatsApp (QR de contact). Alternative : https://wa.me/221751068842
    href: 'https://wa.me/qr/6T5IZ3A6AJLXI1',
  },
  phone: {
    display: '+221 78 836 55 50',
    href: 'tel:+221788365550',
  },
  // À REMPLACER : lien vers votre CV (placez le PDF dans /public/cv-xavier-gaye.pdf)
  cvUrl: '/cv-xavier-gaye.pdf',
  // À COMPLÉTER : vos réseaux sociaux (supprimez ceux que vous n'utilisez pas)
  socials: {
    linkedin: 'https://www.linkedin.com/in/votre-profil',
    instagram: 'https://www.instagram.com/votre-profil',
    behance: 'https://www.behance.net/votre-profil',
    dribbble: 'https://dribbble.com/votre-profil',
    github: 'https://github.com/gaye19392-cpu',
  },
} as const;

/** Liens de navigation : `id` = id de la section ciblée. */
export const navLinks = [
  { id: 'travaux', label: 'Travaux' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'competences', label: 'Compétences' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof navLinks)[number]['id'];
