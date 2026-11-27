import type { IconType } from 'react-icons';
import { SiFigma, SiReact, SiTailwindcss, SiGithub } from 'react-icons/si';
import { TbBrandAdobePhotoshop, TbBrandAdobeIllustrator } from 'react-icons/tb';
import { CanvaIcon } from '@/components/ui/CanvaIcon';
import { VscVscode } from 'react-icons/vsc';
import type { LucideIcon } from 'lucide-react';
import { Lightbulb, MessagesSquare, Clock, Users, ScanSearch, Shuffle } from 'lucide-react';

/* ------------------------------------------------------------------
 * À AJUSTER selon votre vrai profil : compétences, pourcentages, outils.
 * ------------------------------------------------------------------ */

/** A) Compétences techniques / créatives (barres de progression). */
export interface TechSkill {
  name: string;
  level: number; // 0 → 100
}

export const techSkills: TechSkill[] = [
  { name: 'UI/UX Design', level: 90 },
  { name: 'Design graphique', level: 90 },
  { name: 'Identité visuelle / Branding', level: 85 },
  { name: 'Développement web (React, HTML, CSS)', level: 80 },
  { name: 'Design responsive', level: 85 },
  { name: 'Montage / retouche photo', level: 75 },
];

/** B) Outils maîtrisés (badges avec logo). `color` = couleur officielle du logo. */
export interface Tool {
  name: string;
  icon: IconType | typeof CanvaIcon;
  color: string;
}

export const tools: Tool[] = [
  { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
  { name: 'Photoshop', icon: TbBrandAdobePhotoshop, color: '#31A8FF' },
  { name: 'Illustrator', icon: TbBrandAdobeIllustrator, color: '#FF9A00' },
  { name: 'Canva', icon: CanvaIcon, color: '#00C4CC' },
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'VS Code', icon: VscVscode, color: '#007ACC' },
  { name: 'Git / GitHub', icon: SiGithub, color: '#181717' },
];

/** C) Soft skills (cartes avec icône). */
export interface SoftSkill {
  name: string;
  description: string;
  icon: LucideIcon;
}

export const softSkills: SoftSkill[] = [
  { name: 'Créativité', description: 'Des idées originales, pensées pour votre marque.', icon: Lightbulb },
  { name: 'Communication', description: 'Des échanges clairs à chaque étape du projet.', icon: MessagesSquare },
  { name: 'Respect des délais', description: 'Un planning tenu, des livraisons à l’heure.', icon: Clock },
  { name: 'Travail en équipe', description: 'À l’aise avec devs, marketeurs et clients.', icon: Users },
  { name: 'Sens du détail', description: 'Chaque pixel et chaque espacement compte.', icon: ScanSearch },
  { name: 'Adaptabilité', description: 'Rapide à prendre en main un nouveau contexte.', icon: Shuffle },
];
