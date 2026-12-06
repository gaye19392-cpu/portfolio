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
  components/   Navbar, Hero, Projects (+ ProjectModal), About, Skills, Services, Contact, Footer, WhatsAppButton (+ ui/)
  data/         site.ts, projects.ts, skills.ts, services.ts
  assets/       images/ (WebP), projects/<projet>/ (visuels des études de cas), icons/ (SVG)
public/projets/ démos en ligne : teranga-travel/, studio-baobab/, nafa-pay/
design/         planches HTML des visuels de projets + render.cjs (export WebP)
  styles/       tokens.css (design tokens), globals.css
  hooks/        useActiveSection, useScrolled
```

Tout le contenu modifiable se trouve dans `src/data/`. Le design se règle dans `src/styles/tokens.css` (voir `FIGMA.md`).

## Projets (« Mes travaux »)

Les 6 projets sont des **projets conceptuels** (clients imaginaires, travail réel), signalés comme tels sur le site.
Chaque carte ouvre une étude de cas (besoin, réponse, points clés, livrables, outils, galerie) définie dans `src/data/projects.ts`.

- **Démos en ligne** : `public/projets/<projet>/index.html` (HTML/CSS/JS autonome), servies sur `/projets/<projet>/`.
- **Visuels** : planches dans `design/projects/*.html` (chaque `.frame[data-out]` = une image). Pour les régénérer :

```bash
node design/render.cjs            # toutes les planches
```

```bash
node design/render.cjs kora-coffee   # une seule
```

Le script nécessite Playwright et sharp ; les maquettes des sites (`web-mockups.html`) intègrent directement les démos de `public/projets/`.

Pour remplacer un projet conceptuel par un vrai projet client : changez ses textes dans `src/data/projects.ts`, mettez `concept: false` et ses images dans `src/assets/projects/<id>/`.

## Vidéo motion design (réseaux sociaux)

`motion/promo.html` contient l'animation (Reel 9:16, 1080×1920, 27 s) ; ouvrez-la dans un navigateur pour l'aperçu.
Export en MP4 (Playwright + ffmpeg) vers `motion/out/xavier-gaye-reel.mp4` et une miniature `cover.jpg` :

```bash
node motion/render-video.cjs
```

Bande-son entièrement synthétisée, originale et libre de droits, calée sur l'animation :
- effets et gestes (whoosh, impacts, swipes, pops, clics, notification) : `motion/sfx.py` → `motion/out/xavier-gaye-reel-son.mp4`
- musique de fond afro-house 120 BPM : `motion/music.py` → mixée sous les effets (baisse automatique à chaque effet)
  dans `motion/out/xavier-gaye-reel-musique.mp4` (musique seule : `motion/out/musique.wav`)

Tout se génère en une commande :

```bash
pip install numpy
```

```bash
python motion/sfx.py
```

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
