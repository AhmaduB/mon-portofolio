# Portfolio – Amadou Lamarana Bah

React + JavaScript + Tailwind CSS + Vite + Lucide React.

## Lancer le projet
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # version de production dans dist/
```

## Fichiers à ajouter dans `public/`
| Fichier | Rôle |
|---|---|
| `cv-amadou-bah.pdf` | CV téléchargé par les boutons « Télécharger mon CV » |
| `profile.jpg` | Photo de profil (format portrait 4:5, ~800 px) |
| `projects/lam-ai.png`, `projects/gestion-taches.png`, `projects/portfolio.png` | Vraies captures d’écran (16:9, en .webp ou .png compressé) |

Tant qu’une image manque, un emplacement neutre s’affiche à la place.
Pour changer un nom de fichier, modifiez `src/data/profile.ts` ou `src/data/projects.ts`.

## Modifier le contenu
Tout le texte est dans `src/data/` : `profile.ts`, `skills.ts`, `projects.ts`.
Quand un projet a une version en ligne, ajoutez `demo: 'https://…'` : le bouton « Voir le projet » apparaît automatiquement.
Pensez aussi à remplacer `https://github.com/AhmaduB` par le lien exact de chaque dépôt.

## Connecter le formulaire (Formspree, gratuit)
1. Créez un compte sur formspree.io, puis un nouveau formulaire avec votre e-mail.
2. Copiez l’identifiant (ex. `xyzabcd` dans `https://formspree.io/f/xyzabcd`).
3. Créez un fichier `.env` à la racine : `VITE_FORMSPREE_ID=xyzabcd`
4. Relancez `npm run dev`. Sur Vercel/Netlify, ajoutez la même variable dans les réglages du projet.

Sans cette variable, le bouton Envoyer ouvre la messagerie du visiteur avec le message pré-rempli.

## Déployer
**Vercel** : poussez le projet sur GitHub → vercel.com → « Add New Project » → importez le dépôt (Vite est détecté automatiquement).
**Netlify** : « Add new site » → importez le dépôt → build : `npm run build`, dossier : `dist`.
