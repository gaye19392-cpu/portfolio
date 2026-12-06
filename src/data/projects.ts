/**
 * Projets du portfolio.
 *
 * Ce sont des PROJETS CONCEPTUELS : des marques et clients imaginaires, créés pour montrer
 * mon savoir-faire. Ils sont présentés comme tels sur le site (badge « Projet conceptuel »).
 *
 * - Les visuels sont générés depuis design/projects/*.html (voir design/render.cjs).
 * - Les projets web interactifs sont en ligne dans public/projets/<id>/.
 */

// Toutes les images de src/assets/projects/**, importées automatiquement par Vite.
const images = import.meta.glob<string>('../assets/projects/**/*.webp', {
  eager: true,
  import: 'default',
});
const img = (path: string): string => {
  const src = images[`../assets/projects/${path}.webp`];
  if (!src) throw new Error(`Image introuvable : src/assets/projects/${path}.webp`);
  return src;
};

/** Catégories disponibles pour le filtre (« Tous » est ajouté automatiquement). */
export const projectCategories = ['Branding', 'Web', 'UI/UX', 'Réseaux sociaux'] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: number;
  /** Phrase courte affichée sur la carte. */
  summary: string;
  cover: ProjectImage;
  /** Le besoin (fictif) du client. */
  brief: string;
  /** Ce que j'ai conçu pour y répondre. */
  solution: string;
  highlights: string[];
  deliverables: string[];
  tools: string[];
  gallery: ProjectImage[];
  /** Version en ligne (sites et prototype), servie depuis public/projets/. */
  liveUrl?: string;
  liveLabel?: string;
  /** true = marque imaginaire. Passez à false pour un vrai client. */
  concept: boolean;
}

export const projects: Project[] = [
  {
    id: 'teranga-travel',
    title: 'Teranga Travel',
    category: 'Web',
    year: 2026,
    summary: 'Site d’une agence de voyage : destinations, circuits et réservation.',
    cover: { src: img('teranga-travel/cover'), alt: 'Site Teranga Travel affiché sur un ordinateur et un téléphone' },
    brief:
      'Une agence de voyage dakaroise veut vendre ses séjours en ligne à une clientèle locale et étrangère. Son ancien site était lent, illisible sur mobile et ne donnait pas envie de partir.',
    solution:
      'Un site chaleureux construit autour de paysages illustrés du Sénégal (Lac Rose, Saloum, Casamance…). La recherche de séjour est visible dès l’arrivée, les destinations se filtrent en un clic et chaque offre affiche son prix et sa durée.',
    highlights: [
      'Illustrations SVG générées par code : très légères, nettes sur tous les écrans',
      'Moteur de recherche avec contrôle des dates',
      'Filtres de destinations et fenêtre de réservation',
      'Responsive mobile-first et accessible au clavier',
    ],
    deliverables: ['Direction artistique', 'Maquettes', 'Développement front-end'],
    tools: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    gallery: [
      { src: img('teranga-travel/desktop'), alt: 'Page des destinations de Teranga Travel sur ordinateur' },
      { src: img('teranga-travel/mobile'), alt: 'Trois écrans du site Teranga Travel sur mobile' },
    ],
    liveUrl: '/projets/teranga-travel/',
    liveLabel: 'Voir le site en ligne',
    concept: true,
  },
  {
    id: 'kora-coffee',
    title: 'Kora Coffee',
    category: 'Branding',
    year: 2026,
    summary: 'Identité visuelle et packaging d’un torréfacteur artisanal.',
    cover: { src: img('kora-coffee/cover'), alt: 'Sachets de café Kora Coffee et tasse' },
    brief:
      'Un torréfacteur artisanal de Dakar lance sa marque. Il veut une identité premium, enracinée dans la culture sénégalaise, qui se démarque des cafés importés en rayon.',
    solution:
      'Le logo fusionne la calebasse de la kora, instrument des griots, et le grain de café. Une palette terre et or, une typographie à empattements généreuse et un code couleur par café rendent la gamme reconnaissable au premier coup d’œil.',
    highlights: [
      'Logo symbole + logotype, déclinable en une couleur',
      'Palette de 4 couleurs inspirée de la latérite et du kinkéliba',
      'Gamme de 3 sachets avec code couleur par café',
      'Papeterie, gobelet et tote bag',
    ],
    deliverables: ['Logo', 'Charte graphique', 'Packaging', 'Papeterie'],
    tools: ['Illustrator', 'Figma', 'Photoshop'],
    gallery: [
      { src: img('kora-coffee/brand-board'), alt: 'Planche de marque Kora Coffee : logo, couleurs et typographies' },
      { src: img('kora-coffee/packaging'), alt: 'Gamme de trois sachets de café Kora' },
      { src: img('kora-coffee/stationery'), alt: 'Cartes de visite, gobelet et tote bag Kora Coffee' },
    ],
    concept: true,
  },
  {
    id: 'nafa-pay',
    title: 'Nafa Pay',
    category: 'UI/UX',
    year: 2026,
    summary: 'Application de paiement mobile : parcours d’envoi d’argent et design system.',
    cover: { src: img('nafa-pay/cover'), alt: 'Trois écrans de l’application Nafa Pay' },
    brief:
      'Une fintech veut une application de transfert d’argent simple pour des utilisateurs peu habitués aux applications bancaires, souvent en extérieur et avec une connexion faible.',
    solution:
      'Un parcours d’envoi en trois écrans : choisir un contact, taper le montant, confirmer. Les frais sont calculés en direct et affichés avant validation, le solde est vérifié, et les gros boutons restent lisibles en plein soleil.',
    highlights: [
      'Prototype interactif testable dans le navigateur',
      'Clavier numérique, montants rapides et calcul des frais',
      'Contrôle du solde et reçu de transaction',
      'Design system : couleurs, typographie, composants',
    ],
    deliverables: ['Parcours utilisateur', 'Maquettes UI', 'Prototype interactif', 'Design system'],
    tools: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    gallery: [
      { src: img('nafa-pay/flow'), alt: 'Parcours d’envoi d’argent en trois écrans' },
      { src: img('nafa-pay/design-system'), alt: 'Design system de Nafa Pay : couleurs, boutons et composants' },
    ],
    liveUrl: '/projets/nafa-pay/',
    liveLabel: 'Tester le prototype',
    concept: true,
  },
  {
    id: 'sunu-style',
    title: 'Sunu Style',
    category: 'Réseaux sociaux',
    year: 2026,
    summary: 'Campagne Instagram pour le lancement d’une collection de mode wax.',
    cover: { src: img('sunu-style/cover'), alt: 'Profil Instagram Sunu Style et publications' },
    brief:
      'Une marque de mode wax de Dakar lance sa collection « Hivernage 2026 » et organise un défilé. Elle veut un compte Instagram plus cohérent qui donne envie de venir et d’acheter.',
    solution:
      'Un feed en damier qui alterne motif, produit et message, des stories interactives (compte à rebours, sondage, lien produit) et des carrousels de conseils. Motifs wax et typographie condensée créent une signature visuelle forte.',
    highlights: [
      '9 publications pensées comme un ensemble',
      '3 stories : compte à rebours, produit, sondage',
      'Motifs wax créés sur mesure',
      'Gabarits réutilisables pour l’équipe',
    ],
    deliverables: ['Feed Instagram', 'Stories', 'Carrousels', 'Gabarits'],
    tools: ['Figma', 'Canva', 'Illustrator'],
    gallery: [
      { src: img('sunu-style/feed'), alt: 'Grille de 9 publications Instagram Sunu Style' },
      { src: img('sunu-style/stories'), alt: 'Trois stories Instagram Sunu Style' },
    ],
    concept: true,
  },
  {
    id: 'studio-baobab',
    title: 'Studio Baobab',
    category: 'Web',
    year: 2026,
    summary: 'Site vitrine d’un studio d’architecture bioclimatique.',
    cover: { src: img('studio-baobab/cover'), alt: 'Site Studio Baobab affiché sur un ordinateur et un téléphone' },
    brief:
      'Un studio d’architecture spécialisé dans la construction en terre veut présenter ses réalisations à des clients privés et des institutions, avec un site sobre qui met les projets en valeur.',
    solution:
      'Une mise en page éditoriale, de grandes typographies et beaucoup d’espace. Les projets se filtrent par type et s’ouvrent dans une fiche détaillée ; les façades sont dessinées en SVG dans la palette terre du studio.',
    highlights: [
      'Grille éditoriale asymétrique',
      'Fiches projets en fenêtre modale',
      'Formulaire de contact avec validation',
      'Illustrations d’architecture générées en SVG',
    ],
    deliverables: ['Direction artistique', 'Maquettes', 'Développement front-end'],
    tools: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    gallery: [
      { src: img('studio-baobab/desktop'), alt: 'Page des projets du site Studio Baobab' },
      { src: img('studio-baobab/mobile'), alt: 'Trois écrans du site Studio Baobab sur mobile' },
    ],
    liveUrl: '/projets/studio-baobab/',
    liveLabel: 'Voir le site en ligne',
    concept: true,
  },
  {
    id: 'sahel-organics',
    title: 'Sahel Organics',
    category: 'Branding',
    year: 2026,
    summary: 'Logo, charte et packaging d’une marque de produits bio.',
    cover: { src: img('sahel-organics/cover'), alt: 'Bocal de baobab, boîte de bissap et pot de karité Sahel Organics' },
    brief:
      'Une marque de super-aliments et cosmétiques bio (baobab, bissap, karité, moringa) veut entrer en épicerie fine et à l’export, en valorisant les coopératives de femmes qui récoltent les produits.',
    solution:
      'Un logo où le soleil du Sahel se lève derrière une feuille, une palette naturelle avec une couleur par produit, et un système d’étiquettes qui met en avant les bénéfices chiffrés et l’origine.',
    highlights: [
      'Logo et logotype en deux typographies',
      'Palette de 5 couleurs, une par produit',
      'Gamme de 4 emballages : bocal, boîte, bouteille, pot',
      'Système d’étiquettes lisible en 3 secondes',
    ],
    deliverables: ['Logo', 'Charte graphique', 'Packaging', 'Étiquettes'],
    tools: ['Illustrator', 'Figma', 'Photoshop'],
    gallery: [
      { src: img('sahel-organics/brand-board'), alt: 'Planche de marque Sahel Organics' },
      { src: img('sahel-organics/range'), alt: 'Gamme de quatre produits Sahel Organics' },
      { src: img('sahel-organics/label'), alt: 'Étiquette détaillée de la poudre de baobab' },
    ],
    concept: true,
  },
];
