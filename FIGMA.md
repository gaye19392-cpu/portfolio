# Synchroniser le code avec Figma

Fichier source : https://www.figma.com/make/p6cHgrOwGdOrBUwRTOwook/Sans-titre

## 1. Correspondance frames → composants

| Frame / calque Figma | Composant React                    | Données               |
| -------------------- | ---------------------------------- | --------------------- |
| Navbar               | `src/components/Navbar.tsx`        | `src/data/site.ts`    |
| Hero                 | `src/components/Hero.tsx`          | `src/data/testimonials.ts` |
| Projects             | `src/components/Projects.tsx`      | `src/data/projects.ts` |
| About                | `src/components/About.tsx`         | (chiffres en haut du fichier) |
| Skills               | `src/components/Skills.tsx`        | `src/data/skills.ts`  |
| Services             | `src/components/Services.tsx`      | `src/data/services.ts` |
| Testimonials         | `src/components/Testimonials.tsx`  | `src/data/testimonials.ts` |
| Contact              | `src/components/Contact.tsx`       | `src/data/site.ts`    |
| Footer               | `src/components/Footer.tsx`        | `src/data/site.ts`    |
| WhatsAppButton       | `src/components/WhatsAppButton.tsx`| `src/data/site.ts`    |

Gardez ces noms de calques identiques dans Figma : c'est ce qui permet de retrouver le bon fichier.

## 2. Mettre à jour les design tokens

Toutes les valeurs visuelles sont centralisées à **deux endroits seulement** :

- `src/styles/tokens.css` : variables CSS (couleurs en `R G B`, rayons, ombres, espacements). **Source de vérité.**
- `tailwind.config.ts` : expose ces variables à Tailwind (`bg-brand`, `rounded-panel`, `shadow-glow`…). À toucher seulement si vous **ajoutez** un token.

Procédure :

1. Dans Figma, ouvrez **Dev Mode** (ou le panneau *Local variables*).
2. Pour chaque couleur modifiée, convertissez le hex en `R G B` (ex. `#FF9F1C` → `255 159 28`) et remplacez la valeur dans `tokens.css`.
3. Rayons / ombres / espacements : copiez les valeurs px de l'inspecteur dans la variable correspondante.
4. Polices : changez la balise Google Fonts dans `index.html` et `fontFamily` dans `tailwind.config.ts`.
5. `npm run dev` et vérifiez visuellement chaque section.

## 3. Exporter les images et icônes

- **Images** : sélectionnez le calque → Export → PNG 2x, puis convertissez en **WebP** (https://squoosh.app, qualité 80).
  Déposez-les dans `src/assets/images/` en **gardant le même nom de fichier** pour ne rien changer au code.
  - Portrait du hero : fond **transparent** obligatoire (`portrait-cutout.webp`, ~800×1000).
  - Projets : 1200×900 (ratio 4:3).
  - Avatars : 160×160.
- **Icônes** : Export → SVG, dans `src/assets/icons/`. Les icônes génériques viennent de `lucide-react`, les logos de `react-icons`.

## 4. Avec le serveur MCP Figma (optionnel)

Si vous utilisez Claude Code / Cursor avec le **Figma Dev Mode MCP server** activé dans l'app Figma desktop :

1. Sélectionnez la frame modifiée dans Figma.
2. Demandez à l'assistant : « mets à jour `<Composant>.tsx` à partir de la sélection Figma, en réutilisant les tokens de `tokens.css` ».
3. Vérifiez que le code généré n'introduit pas de couleurs en dur : tout doit passer par les tokens.

## 5. Figma Make

Un fichier **Figma Make** génère déjà du code React. Pour en récupérer les valeurs : ouvrez le fichier → onglet **Code** →
téléchargez le projet, puis reportez couleurs, textes et espacements dans les fichiers ci-dessus (pas de copier-coller de composants entiers,
pour garder la structure et l'accessibilité de ce projet).
