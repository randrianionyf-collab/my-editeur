# My Éditeur — Playground Duperré

Éditeur de design dans le navigateur, inspiré de Figma. Projet d’apprentissage en Next.js.

## Technologies

Next.js (App Router), React, TypeScript, Tailwind CSS, Konva / react-konva, Zustand, lucide-react.

## Installation

```bash
git clone url
cd my-editeur
npm install
npm run dev
```

Puis ouvrir http://localhost:3000/editor

## Fonctionnalités

**Formes et texte.** La barre d’outils ajoute un rectangle, une ellipse, un polygone, une étoile, une ligne, une flèche ou un texte, au centre de la vue. Chaque objet est enregistré dans le tableau `shapes` du store, puis dessiné par `ShapeItem` selon son `type`. L’outil Image importe un fichier image, l’ajoute au canvas comme remplissage recadrable et permet de le remplacer depuis les propriétés. Un double-clic sur un texte permet de le modifier.

**Navigation.** L’outil main (ou la barre d’espace) déplace la vue en glissant. La molette fait défiler, et `Ctrl` + molette zoome en gardant fixe le point sous la souris.

**Calques.** La liste de gauche montre les objets, celui de devant en haut. Un clic sélectionne l’objet ; les commandes permettent de renommer, réordonner, verrouiller ou masquer un calque.


**Propriétés.** Le panneau de droite modifie l’objet sélectionné : position, taille, rotation, opacité, coins arrondis, couleur, contour et ombre. Les couleurs/remplissages, styles typographiques et effets peuvent être enregistrés dans la bibliothèque de styles partagés puis appliqués à d’autres calques. Le canvas se met à jour immédiatement. Le bouton « Exporter » télécharge l’objet seul.

**Menu clic droit.** Il permet de mettre au premier plan, dupliquer, verrouiller ou supprimer l’objet.

**Undo / Redo.** Avant chaque modification, l’état précédent est gardé dans `past`. Undo le restaure et place l’état annulé dans `future`, que Redo relit.

**Export PNG.** Le bouton « Share » retire la sélection, puis télécharge la zone du fond (800 × 600) en image.

**Crayon et plume.** Le crayon enregistre les points suivis par la souris. La plume pose des points d’ancrage : clic pour une droite, clic-glisser pour une courbe.

**Frame, Section, Slice.** Frame et Section déplacent les objets placés entièrement à l’intérieur. La Slice délimite une zone à exporter par double-clic.

**Sélection avancée.** `Maj` + clic sélectionne plusieurs objets, des poignées les redimensionnent et les pivotent, et le clic droit permet de les grouper.

## Architecture

```text
src/
├── app/              pages Next.js
├── components/       Header
├── features/editor/  Canvas, ShapeItem, Toolbar, panneaux
├── hooks/            menu contextuel, taille, outil main
├── stores/           état global (Zustand)
├── services/         export PNG
├── interfaces/       types TypeScript
└── constants/        formes de départ
```

Chemin d’une donnée : **store → Canvas → ShapeItem → Konva**.

## Organisation Git (Git Flow)

| Branche | Rôle |
|---|---|
| `main` | version stable |
| `develop` | travail en cours |
| `feature/*` | une fonctionnalité |
| `hotfix/*` | correction urgente |

Messages de commit : `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `chore:`.

## Difficultés rencontrées

| Problème | Cause | Solution |
|---|---|---|
| Formes invisibles | dimensions non transmises à Konva | passer `width`, `height` ou les rayons |
| Texte absent | type `"text"` au lieu de `"Text"` | utiliser le même nom partout |
| Espace impossible à écrire | l’outil main bloquait la touche | ignorer les champs de saisie |
