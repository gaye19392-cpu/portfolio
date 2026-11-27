# Portfolio — Xavier Gaye

Site one-page en React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion.

## Démarrage

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # build de production dans dist/
npm run preview    # prévisualiser le build
```

## Structure

```
src/
  components/   Navbar, Hero, Projects, About, Skills, Services, Contact, Footer, WhatsAppButton (+ ui/)
  data/         site.ts, projects.ts, skills.ts, services.ts
  assets/       images/ (WebP), icons/ (SVG)
  styles/       tokens.css (design tokens), globals.css
  hooks/        useActiveSection, useScrolled
```

Tout le contenu modifiable se trouve dans `src/data/`. Le design se règle dans `src/styles/tokens.css` (voir `FIGMA.md`).

## Formulaire de contact

Copiez `.env.example` en `.env` et renseignez `VITE_FORM_ENDPOINT` (ex. Formspree, gratuit).
Sans endpoint, le bouton « Envoyer » ouvre la messagerie de l'internaute avec le message pré-rempli.

## Déploiement

**Vercel** : importez le dépôt GitHub sur vercel.com → framework « Vite » détecté → Deploy.
Ajoutez `VITE_FORM_ENDPOINT` dans *Settings → Environment Variables*.

**Netlify** : importez le dépôt sur app.netlify.com (le fichier `netlify.toml` configure le build) → Deploy.
Ajoutez `VITE_FORM_ENDPOINT` dans *Site configuration → Environment variables*.

## CV

Le CV se modifie dans `cv/cv.html` (photo : `cv/photo.webp`), puis se régénère en PDF :

```bash
node cv/build-cv.cjs
```

Le fichier `public/cv-xavier-gaye.pdf` est mis à jour : c'est lui que télécharge le bouton « Télécharger mon CV ».
Les champs en orange italique `[...]` sont à compléter.
