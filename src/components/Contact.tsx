import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Loader2, Mail, Phone, Send, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaWhatsapp } from 'react-icons/fa6';
import { z } from 'zod';
import { site } from '@/data/site';
import { SocialLinks } from './SocialLinks';
import { Reveal } from './ui/Reveal';

/** Schéma de validation du formulaire (messages d'erreur en français). */
const contactSchema = z.object({
  name: z.string().trim().min(2, 'Merci d’indiquer votre nom (2 caractères minimum).').max(80, 'Nom trop long.'),
  email: z.string().trim().min(1, 'Merci d’indiquer votre email.').pipe(z.email('Cette adresse email ne semble pas valide.')),
  message: z
    .string()
    .trim()
    .min(10, 'Votre message doit contenir au moins 10 caractères.')
    .max(2000, 'Votre message ne doit pas dépasser 2000 caractères.'),
});
type ContactValues = z.infer<typeof contactSchema>;

/**
 * Service d'envoi : définissez VITE_FORM_ENDPOINT (ex. Formspree : https://formspree.io/f/xxxx)
 * dans un fichier .env. Sans endpoint, le formulaire ouvre le client mail pré-rempli.
 */
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

const contactMethods = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: Mail, external: false },
  { label: 'WhatsApp', value: site.whatsapp.display, href: site.whatsapp.href, icon: FaWhatsapp, external: true },
  { label: 'Appel direct', value: site.phone.display, href: site.phone.href, icon: Phone, external: false },
];

/** Contact — frame Figma "Contact" : fond orange, coordonnées cliquables, formulaire validé. */
export function Contact() {
  const [status, setStatus] = useState<'idle' | 'success' | 'mailto' | 'error'>('idle');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema), mode: 'onTouched' });

  const onSubmit = async (values: ContactValues) => {
    setStatus('idle');
    if (!FORM_ENDPOINT) {
      // Repli : ouverture du client mail avec le message pré-rempli.
      const subject = encodeURIComponent(`Nouveau projet — ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus('mailto');
      reset();
      return;
    }
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  const fieldClass = (hasError: boolean) =>
    `mt-2 w-full rounded-card border-2 bg-card px-4 py-3.5 text-ink placeholder:text-ink/40 outline-none transition-colors focus:bg-white ${
      hasError ? 'border-red-600 focus:border-red-600' : 'border-transparent focus:border-brand'
    }`;

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-hero bg-brand px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-white/30 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-32 -left-20 -z-10 h-96 w-96 rounded-full bg-brand-dark/40 blur-3xl" />

          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            {/* Coordonnées */}
            <div>
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-ink/75">Contact</p>
                <h2 id="contact-title" className="heading-display mt-4 text-6xl text-ink sm:text-7xl lg:text-8xl">
                  Travaillons ensemble
                </h2>
                <p className="mt-5 max-w-md text-lg text-ink/80">
                  Un projet, une idée, une question ? Écrivez-moi : je réponds en général sous 24 h.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <ul className="mt-10 space-y-3">
                  {contactMethods.map(({ label, value, href, icon: Icon, external }) => (
                    <li key={label}>
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="group flex items-center gap-4 rounded-panel bg-white/90 p-3 pr-6 shadow-soft backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
                      >
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors group-hover:bg-brand-dark">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold uppercase tracking-widest text-ink/60">
                            {label}
                          </span>
                          <span className="block truncate font-semibold text-ink">{value}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <SocialLinks className="mt-8" itemClassName="bg-ink text-white hover:bg-white hover:text-ink" />
              </Reveal>
            </div>

            {/* Formulaire */}
            <Reveal delay={0.15}>
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                aria-label="Formulaire de contact"
                className="rounded-panel bg-white p-6 shadow-lift sm:p-10"
              >
                <div className="space-y-5">
                  <div>
                    <label htmlFor="name" className="text-sm font-semibold">
                      Nom
                    </label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Votre nom"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      className={fieldClass(!!errors.name)}
                      {...register('name')}
                    />
                    <FieldError id="name-error" message={errors.name?.message} />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-semibold">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="vous@exemple.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={fieldClass(!!errors.email)}
                      {...register('email')}
                    />
                    <FieldError id="email-error" message={errors.email?.message} />
                  </div>
                  <div>
                    <label htmlFor="message" className="text-sm font-semibold">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="Parlez-moi de votre projet…"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={`${fieldClass(!!errors.message)} resize-y`}
                      {...register('message')}
                    />
                    <FieldError id="message-error" message={errors.message?.message} />
                  </div>
                </div>

                <button type="submit" disabled={isSubmitting} className="btn-primary mt-8 w-full disabled:opacity-70">
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  {isSubmitting ? 'Envoi…' : 'Envoyer'}
                </button>

                <div aria-live="polite" role="status">
                  <AnimatePresence>
                    {status !== 'idle' && (
                      <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className={`mt-5 flex items-start gap-2 rounded-card p-4 text-sm font-medium ${
                          status === 'error' ? 'bg-red-50 text-red-800' : 'bg-emerald-50 text-emerald-800'
                        }`}
                      >
                        {status === 'error' ? (
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        )}
                        {status === 'success' && 'Merci ! Votre message a bien été envoyé. Je vous réponds très vite.'}
                        {status === 'mailto' &&
                          'Merci ! Votre messagerie s’est ouverte avec votre message pré-rempli : il ne reste qu’à l’envoyer.'}
                        {status === 'error' &&
                          `Oups, l’envoi a échoué. Réessayez ou écrivez-moi directement à ${site.email}.`}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-700">
      <AlertCircle className="h-4 w-4" aria-hidden="true" />
      {message}
    </p>
  );
}
