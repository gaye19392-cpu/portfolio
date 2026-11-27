import type { LucideIcon } from 'lucide-react';
import { MonitorSmartphone, PenTool, Palette, Megaphone } from 'lucide-react';

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
}

/** À ADAPTER : vos services et leur description. */
export const services: Service[] = [
  {
    title: 'Création de site web',
    description: 'Sites vitrines et landing pages rapides, responsives et optimisés pour le référencement.',
    icon: MonitorSmartphone,
    features: ['React / Vite', 'SEO de base', 'Mise en ligne'],
  },
  {
    title: 'Design UI/UX',
    description: 'Maquettes et prototypes Figma centrés sur l’utilisateur, du wireframe au design system.',
    icon: PenTool,
    features: ['Wireframes', 'Prototypes', 'Design system'],
  },
  {
    title: 'Identité visuelle et logo',
    description: 'Un logo et une charte graphique cohérents qui donnent du caractère à votre marque.',
    icon: Palette,
    features: ['Logo', 'Charte graphique', 'Papeterie'],
  },
  {
    title: 'Design pour réseaux sociaux',
    description: 'Visuels, templates et campagnes qui captent l’attention et font grandir votre audience.',
    icon: Megaphone,
    features: ['Posts & stories', 'Templates', 'Campagnes'],
  },
];
