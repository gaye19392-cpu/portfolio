import avatar5 from '@/assets/images/avatar-5.webp';
import avatar6 from '@/assets/images/avatar-6.webp';
import avatar7 from '@/assets/images/avatar-7.webp';

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  photo: string;
  rating: 1 | 2 | 3 | 4 | 5;
}

/** À REMPLACER : avis réels de vos clients (avec leur accord). */
export const testimonials: Testimonial[] = [
  {
    name: 'Aminata Diallo',
    role: 'Fondatrice, Kora Coffee',
    quote:
      'Xavier a compris notre univers dès le premier échange. Notre nouvelle identité a transformé la perception de la marque.',
    photo: avatar5,
    rating: 5,
  },
  {
    name: 'Moussa Ndiaye',
    role: 'CEO, Teranga Travel',
    quote:
      'Un site magnifique, rapide et livré dans les délais. Nos réservations en ligne ont doublé en trois mois.',
    photo: avatar6,
    rating: 5,
  },
  {
    name: 'Claire Martin',
    role: 'Product Manager, Wari Pay',
    quote:
      'Rigoureux, à l’écoute et force de proposition. Les maquettes étaient claires et faciles à intégrer pour l’équipe dev.',
    photo: avatar7,
    rating: 5,
  },
];

/** Avis court affiché dans le hero. */
export const heroTestimonial = testimonials[0];
