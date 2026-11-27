import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import { site } from '@/data/site';

/** WhatsAppButton — bouton flottant fixe en bas à droite. */
export function WhatsAppButton() {
  return (
    <motion.a
      href={site.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter sur WhatsApp (nouvel onglet)"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 18 }}
      className="group fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.7)] transition-transform hover:scale-110 sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
    >
      <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 motion-safe:animate-ping [animation-duration:2.5s]" />
      <FaWhatsapp className="relative h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-semibold opacity-0 transition-opacity group-hover:opacity-100 sm:block">
        Écrivez-moi sur WhatsApp
      </span>
    </motion.a>
  );
}
