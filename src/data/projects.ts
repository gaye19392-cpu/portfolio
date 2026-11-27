import project1 from '@/assets/images/project-1.webp';
import project2 from '@/assets/images/project-2.webp';
import project3 from '@/assets/images/project-3.webp';
import project4 from '@/assets/images/project-4.webp';
import project5 from '@/assets/images/project-5.webp';
import project6 from '@/assets/images/project-6.webp';

/** Catégories disponibles pour le filtre ("Tous" est ajouté automatiquement). */
export const projectCategories = ['Branding', 'Web', 'UI/UX', 'Réseaux sociaux'] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  image: string;
  /** Lien vers l'étude de cas (Behance, Dribbble, site en ligne…). */
  url: string;
}

/**
 * À REMPLACER : vos vrais projets.
 * Images recommandées : WebP, 1200×900 px (ratio 4:3), < 200 Ko.
 */
export const projects: Project[] = [
  {
    id: 'kora-coffee',
    title: 'Kora Coffee',
    category: 'Branding',
    description: 'Identité visuelle complète pour un torréfacteur artisanal.',
    image: project1,
    url: '#',
  },
  {
    id: 'teranga-travel',
    title: 'Teranga Travel',
    category: 'Web',
    description: 'Site vitrine et réservation pour une agence de voyage.',
    image: project2,
    url: '#',
  },
  {
    id: 'pay-mobile',
    title: 'Wari Pay',
    category: 'UI/UX',
    description: 'Application mobile de paiement : parcours et design system.',
    image: project3,
    url: '#',
  },
  {
    id: 'dakar-fashion',
    title: 'Dakar Fashion Week',
    category: 'Réseaux sociaux',
    description: 'Campagne Instagram et kit de visuels pour l’événement.',
    image: project4,
    url: '#',
  },
  {
    id: 'studio-baobab',
    title: 'Studio Baobab',
    category: 'Web',
    description: 'Portfolio interactif pour un studio d’architecture.',
    image: project5,
    url: '#',
  },
  {
    id: 'sahel-organics',
    title: 'Sahel Organics',
    category: 'Branding',
    description: 'Logo, packaging et charte graphique d’une marque bio.',
    image: project6,
    url: '#',
  },
];
